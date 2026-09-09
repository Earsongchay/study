# 13 — Uploads and Downloads

## Upload one file

```ts
await page.getByLabel('Profile photo').setInputFiles('e2e/fixtures/avatar.png')
await expect(page.getByAltText('Profile preview')).toBeVisible()
```

## Upload multiple files

```ts
await page.getByLabel('Attachments').setInputFiles([
  'e2e/fixtures/report.pdf',
  'e2e/fixtures/photo.jpg',
])
```

## Upload an in-memory file

```ts
await page.getByLabel('CSV file').setInputFiles({
  name: 'products.csv',
  mimeType: 'text/csv',
  buffer: Buffer.from('name,price\nCoca,1.00\n'),
})
```

## File chooser

Use this when the file input is created only after clicking:

```ts
const chooserPromise = page.waitForEvent('filechooser')
await page.getByRole('button', { name: 'Choose file' }).click()
const chooser = await chooserPromise
await chooser.setFiles('e2e/fixtures/avatar.png')
```

## Download

```ts
const downloadPromise = page.waitForEvent('download')
await page.getByRole('button', { name: 'Download invoice' }).click()
const download = await downloadPromise

expect(download.suggestedFilename()).toBe('invoice.pdf')
const path = await download.path()
expect(path).not.toBeNull()
```

Start the event wait before clicking.

## Save and inspect text

```ts
const download = await downloadPromise
const stream = await download.createReadStream()
const chunks: Buffer[] = []
for await (const chunk of stream) chunks.push(Buffer.from(chunk))
const content = Buffer.concat(chunks).toString('utf8')
expect(content).toContain('Task title')
```

For PDFs, XLSX, images, and archives, use a format-aware parser. Do not assert only that a file was downloaded when its contents are the product requirement.

## Safety

- Use synthetic fixtures without personal or production data.
- Validate filename, MIME type, size limit, error UI, and content where relevant.
- Keep generated downloads in Playwright-managed temporary paths.
- Test malicious extensions/content at security boundaries with safe fixtures.
