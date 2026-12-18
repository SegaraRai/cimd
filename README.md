# Client ID Metadata Documents

[Browse the directory](https://cimd.roundtrip.dev/) to find an OAuth client, check its redirect hosts, and copy its Client ID Metadata Document (CIMD) URL.

For example, the client ID for [Muse](clients/muse.json) is [https://cimd.roundtrip.dev/clients/muse.json](https://cimd.roundtrip.dev/clients/muse.json). Open that URL to inspect the full redirect URIs and other client metadata.

## Add a client

1. Create `clients/<name>.json` using [muse.json](clients/muse.json) as an example.
2. Set `client_id` to `https://cimd.roundtrip.dev/clients/<name>.json`. Provide the client's display name in `client_name` and its callback URLs in `redirect_uris`.
3. Check the directory and JSON locally, then open a pull request.

Every document is public and served unchanged. Keep credentials and other private data out of these files. Renaming a file changes its published URL and requires a new client ID.

## Local development

Install [Vite+](https://viteplus.dev/) and run the following commands from the repository root.

```sh
vp i
vp run dev
```

Run `vp check` to check formatting, linting, and types. Run `vp run build` to generate the static Astro site in `dist/`.

## Deployment

[GitHub Actions](https://github.com/SegaraRai/cimd/actions/workflows/site.yml) builds the site and verifies that each published JSON file matches its source and that its client ID matches its URL. Successful pushes to `main` deploy to Cloudflare.

## License

[The Unlicense](LICENSE)
