import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const base = process.env.COURSEKIN_TEST_URL || 'http://127.0.0.1:5177';
const out = path.join(ROOT, 'web/outputs');
await fs.mkdir(out, { recursive: true });
const checks = [], errors = [], requests = [];
let mode = 'valid', posts = 0;
const browser = await chromium.launch({ executablePath: process.env.COURSEKIN_TEST_EXECUTABLE || undefined, headless: process.env.COURSEKIN_TEST_HEADLESS !== '0' });
const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const pdfWorkers = [];
page.on('worker', worker => {
    // This fixture does not load a model. PDF.js owns the page workers,
    // including blob wrappers used for its cross-origin worker module.
    const record = { url: worker.url(), closed: false };
    pdfWorkers.push(record);
    worker.on('close', () => { record.closed = true; });
});
page.on('pageerror', e => errors.push(e.message));
page.on('request', r => { if (r.method() === 'POST')
    requests.push({ url: r.url(), method: r.method() }); });
function ok(name, value) { assert.ok(value, name); checks.push(name); }
async function state() { return page.evaluate(() => new Promise((resolve, reject) => { const r = indexedDB.open('coursekin-browser', 1); r.onsuccess = () => { const d = r.result, q = d.transaction('classes').objectStore('classes').getAll(); q.onsuccess = () => { resolve(q.result); d.close(); }; q.onerror = () => reject(q.error); }; r.onerror = () => reject(r.error); })); }
async function ask(question) { await page.locator('#question').fill(question); await page.locator('#ask').click(); await page.locator('#ask').waitFor({ state: 'visible' }); await page.waitForFunction(() => !document.getElementById('ask').disabled); }
try {
    await page.route('**/api/answer/visitor', async (route) => { posts++; const input = route.request().postDataJSON().question; if (mode === 'slow') {
        await new Promise(r => setTimeout(r, 3000));
        try {
            await route.fulfill({ status: 503, json: { error: 'fixture delayed' } });
        }
        catch { }
        ;
        return;
    } if (mode === 'invalid') {
        await route.fulfill({ json: { model: 'gpt-5.4', value: { answer: 'A fabricated answer [source:99]', sourceIds: ['99'] } } });
        return;
    } const source = input.excerpts.find(s => s.text.includes('40 percent')) || input.excerpts[0]; await route.fulfill({ json: { model: 'gpt-5.4', value: { answer: `The final exam is worth 40 percent [source:${source.id}].`, sourceIds: [source.id] } } }); });
    await page.goto(base);
    const grading = (await fs.readFile(path.join(ROOT, 'examples/practice-syllabus.md'), 'utf8')).split(/\r?\n/).slice(4, 6).join('\n');
    const excerpt = page.locator('.intro blockquote');
    ok('saved answer shows exact syllabus lines 5–6 on arrival', await excerpt.isVisible() && await excerpt.textContent() === grading);
    for (const [features, result] of [[null, 'No WebGPU adapter'], [[], '32-bit fallback'], [['shader-f16'], '16-bit support']]) {
        await page.evaluate(features => Object.defineProperty(navigator, 'gpu', {
            configurable: true, value: { requestAdapter: async () => features && { features: new Set(features) } },
        }), features);
        await page.locator('#check-gpu').press('Enter');
        await page.locator('#gpu-status').filter({ hasText: result }).waitFor();
        ok('GPU check stays local: ' + result, !posts && !pdfWorkers.length && await page.locator('[value="device"]').isChecked());
    }
    await page.evaluate(() => delete navigator.gpu);
    await page.locator('#class-name').fill('Biology 101 practice');
    await page.locator('#class-form button').click();
    await page.waitForFunction(() => document.querySelector('#class-select').options.length === 1);
    ok('class saved', (await state())[0].name === 'Biology 101 practice');
    // Hold only the first read so progress can be checked without a timing race.
    await page.evaluate(() => {
        const read = File.prototype.arrayBuffer;
        File.prototype.arrayBuffer = async function () {
            File.prototype.arrayBuffer = read;
            await new Promise(resolve => { window.resumeImport = resolve; });
            return read.call(this);
        };
    });
    await page.locator('#materials').setInputFiles([path.join(ROOT, 'examples/biology-textbook.txt'), path.join(ROOT, 'examples/practice-syllabus.md'), path.join(out, 'fixtures/practice-textbook.docx'), path.join(out, 'fixtures/practice-syllabus.pdf')]);
    ok('first import shows file progress', (await page.locator('#import-status').innerText()).includes('1 of 4'));
    ok('no overlapping import or answer cancellation', await page.locator('#materials').isDisabled() && await page.locator('#stop-answer').isHidden());
    await page.evaluate(() => window.resumeImport());
    await page.waitForFunction(() => !document.querySelector('#materials').disabled);
    const courses = await state();
    ok('TXT Markdown DOCX PDF parsed locally', courses[0].documents.length === 4);
    ok('one-page text attachment uses singular label', await page.locator('#documents li').filter({ hasText: /biology-textbook\.txt · 1 page Remove/ }).count() === 1);
    ok('two-page PDF attachment uses plural label', await page.locator('#documents li').filter({ hasText: /practice-syllabus\.pdf · 2 pages Remove/ }).count() === 1);
    ok('PDF extracted weight and date', courses[0].documents.find(d => d.name.endsWith('.pdf')).pages[0].includes('June 11'));
    ok('DOCX extracted textbook', courses[0].documents.find(d => d.name.endsWith('.docx')).pages[0].includes('thylakoid'));
    await page.waitForFunction(() => !document.querySelector('#materials').disabled);
    ok('PDF extraction closes its worker', pdfWorkers.length > 0 && pdfWorkers.every(worker => worker.closed));
    ok('no upload POST during import', posts === 0);
    await page.locator('[name="answer-mode"][value="hosted"]').check();
    const beforeMissingKey = await state();
    await ask('What percent of the grading is the final exam?');
    ok('missing key shows actionable error', (await page.locator('#study-error').innerText()).includes('Enter your own OpenAI API key'));
    ok('missing key makes no provider request', posts === 0);
    ok('missing key ends reading status', !(await page.locator('#task-status').innerText()).startsWith('Reading'));
    ok('missing key preserves question', await page.locator('#question').inputValue() === 'What percent of the grading is the final exam?');
    ok('missing key preserves saved class', JSON.stringify(await state()) === JSON.stringify(beforeMissingKey));
    const fakeKey = 'sk-' + 'fixture'.repeat(6);
    await page.locator('#hosted-key').fill(fakeKey);
    await ask('What percent of the grading is the final exam?');
    ok('valid fixture answer rendered', await page.locator('#conversation').innerText().then(t => t.includes('40 percent')));
    await page.locator('#conversation details').first().evaluate(e => e.open = true);
    ok('citation opens exact imported text', await page.locator('#conversation details pre').first().innerText().then(t => t.includes('40 percent')));
    const before = (await state())[0];
    ok('successful answer saved', before.messages.length === 2);
    mode = 'invalid';
    await ask('What percent is the final exam worth?');
    ok('invalid source reference rejected', await page.locator('#study-error').innerText().then(t => t.includes('valid source references')));
    ok('invalid response preserves conversation', (await state())[0].messages.length === 2);
    mode = 'slow';
    await page.locator('#question').fill('What percent is the final exam worth?');
    await page.locator('#ask').click();
    await page.locator('#stop-answer').click();
    await page.waitForFunction(() => !document.querySelector('#ask').disabled);
    ok('cancel keeps question', await page.locator('#question').inputValue() === 'What percent is the final exam worth?');
    ok('cancel preserves saved conversation', (await state())[0].messages.length === 2);
    ok('cancel retains stopped status', (await page.locator('#task-status').innerText()).includes('Answer stopped'));
    const count = posts;
    await ask('xyznotfound');
    ok('missing passage stops before provider', posts === count);
    ok('missing passage gives useful message', await page.locator('#study-error').innerText().then(t => t.includes('No matching passages')));
    // Abort one genuine IndexedDB write. This simulates quota/storage failure,
    // while retaining the app's real UI, transaction and export behavior.
    await page.evaluate(() => { const original = IDBObjectStore.prototype.put; IDBObjectStore.prototype.put = function (...args) { const result = original.apply(this, args); this.transaction.abort(); IDBObjectStore.prototype.put = original; return result; }; });
    mode = 'valid';
    await ask('What percent is the final exam worth?');
    ok('aborted transaction leaves saved messages unchanged', (await state())[0].messages.length === 2);
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#backup').click();
    const download = await downloadPromise;
    await download.saveAs(path.join(out, 'class.json'));
    const backup = JSON.parse(await fs.readFile(path.join(out, 'class.json'), 'utf8'));
    ok('storage failure also leaves exported conversation unchanged', backup.messages.length === 2);
    ok('backup excludes key', !JSON.stringify(backup).includes(fakeKey));
    await page.locator('#restore').setInputFiles(path.join(out, 'class.json'));
    await page.waitForFunction(() => document.querySelector('#class-select').options.length === 2);
    ok('restore creates new class', (await state()).length === 2);
    const restored = (await state()).find(c => c.id !== before.id);
    ok('restore disambiguates the selected class', restored.name === 'Biology 101 practice (2)' && await page.inputValue('#class-select') === restored.id);
    assert.deepEqual(restored.documents, before.documents);
    assert.equal(restored.messages[1].sources[0].text, before.messages[1].sources[0].text);
    await page.locator('#restore').setInputFiles(path.join(out, 'fixtures/bad-backup.json'));
    await page.waitForFunction(() => !document.querySelector('#restore').disabled);
    ok('invalid backup preserves classes', (await state()).length === 2);
    ok('invalid backup explained', await page.locator('#study-error').innerText().then(t => t.includes('not a supported')));
    await page.evaluate(() => {
        const original = IDBObjectStore.prototype.delete;
        IDBObjectStore.prototype.delete = function (...args) {
            const result = original.apply(this, args);
            this.transaction.abort();
            IDBObjectStore.prototype.delete = original;
            return result;
        };
    });
    page.once('dialog', d => d.accept());
    await page.locator('#delete-class').click();
    await page.waitForFunction(() => document.querySelector('#study-error').textContent.includes('Browser storage could not save'));
    ok('failed deletion keeps both classes', (await state()).length === 2);
    ok('failed deletion explains storage failure', await page.locator('#study-error').innerText().then(t => t.includes('saved class is unchanged')));
    page.once('dialog', d => d.accept());
    await page.locator('#delete-class').click();
    await page.waitForFunction(() => document.querySelector('#class-select').options.length === 1);
    ok('delete removes only selected class', (await state()).length === 1);
    await page.reload();
    await page.waitForFunction(() => document.querySelector('#class-select').options.length === 1);
    ok('reload retains class and conversation', (await state())[0].messages.length === 2);
    ok('reload clears API key', await page.locator('#hosted-key').inputValue() === '');
    ok('reload returns to device mode', await page.locator('[value="device"]').isChecked());
    await page.locator('[value="hosted"]').check();
    await page.locator('#hosted-key').fill(fakeKey);
    await page.locator('[value="device"]').check();
    ok('switch to device clears key', await page.locator('#hosted-key').inputValue() === '');
    await page.locator('#materials').setInputFiles(path.join(out, 'fixtures/unreadable.pdf'));
    await page.waitForFunction(() => !document.querySelector('#materials').disabled);
    ok('unreadable file preserves materials', (await state())[0].documents.length === 4);
    ok('unreadable file offers retry', (await page.locator('#import-status').innerText()).includes('try again'));
    ok('failed material import ends reading status', !(await page.locator('#import-status').innerText()).startsWith('Reading'));
    ok('malformed PDF closes its worker', pdfWorkers.every(worker => worker.closed));
    const pdf = await fs.readFile(path.join(out, 'fixtures/practice-syllabus.pdf'));
    // Keep PDF byte offsets intact while simulating a revised syllabus.
    const revised = Buffer.from(pdf.toString('latin1').replace('June 11', 'June 18'), 'latin1');
    await page.locator('#materials').setInputFiles({ name: 'practice-syllabus.pdf', mimeType: 'application/pdf', buffer: revised });
    await page.waitForFunction(() => !document.querySelector('#materials').disabled);
    const updated = (await state())[0];
    assert.deepEqual(updated.documents.slice(0, 4), before.documents);
    ok('valid PDF import works after malformed load', updated.documents.length === 5 && updated.documents[4].pages[0].includes('June 18'));
    ok('recovered PDF import closes its worker', pdfWorkers.every(worker => worker.closed));
    for (const width of [1440, 390, 320]) {
        await page.setViewportSize({ width, height: 1000 });
        await page.screenshot({ path: path.join(out, `viewport-${width}.png`), fullPage: true });
        ok(`viewport ${width} has no horizontal overflow`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await page.locator('#materials').setInputFiles(path.join(ROOT, 'examples/biology-textbook.txt'));
    await page.waitForFunction(() => !document.querySelector('#materials').disabled);
    assert.deepEqual((await state())[0], updated);
    ok('reupload explains skipped duplicate', (await page.innerText('#import-status')).includes('Skipped 1 duplicate'));
    const notes = { name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('New notes') };
    await page.locator('#materials').setInputFiles([notes, { ...notes, name: 'copy.txt' }]);
    await page.waitForFunction(() => !document.querySelector('#materials').disabled);
    ok('skip duplicate in the same batch', (await state())[0].documents.length === 6);
    await page.fill('#class-name', 'biology  101 practice');
    await page.click('#class-form button');
    await page.waitForFunction(() => document.querySelector('#class-select').options.length === 2);
    ok('add disambiguates names ignoring case and spacing', (await page.innerText('#class-select option:checked')).endsWith(' (2)'));
    ok('no unexpected page errors', errors.length === 0);
}
catch (error) {
    errors.push(error.stack);
    throw error;
}
finally {
    await fs.writeFile(path.join(out, 'verification.json'), JSON.stringify({ url: base, browser: browser.version(), checks, errors, requests, pdfWorkers, providerBoundary: 'synthetic responses; actual UI/storage/parser/recovery', status: errors.length ? 'failed' : 'passed' }, null, 2));
    await browser.close();
}
