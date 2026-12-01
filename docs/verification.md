# Verification and troubleshooting

## Terminal checks

Copy the HTTP website endpoint from the console and omit the trailing slash.

~~~bash
SITE_URL='http://replace-with-your-bucket-website-endpoint'
curl -I "$SITE_URL/"
curl -I "$SITE_URL/styles.css"
curl -I "$SITE_URL/app.js"
curl -I "$SITE_URL/media/signal-study.mp4"
curl -I "$SITE_URL/media/signal-study.jpg"
curl -sS -D - -o /dev/null -H 'Range: bytes=0-1023' "$SITE_URL/media/signal-study.mp4"
curl -i "$SITE_URL/missing-page"
~~~

| Check | Expected result |
| --- | --- |
| Home page | HTTP 200 and `text/html` |
| Stylesheet | HTTP 200 and `text/css` |
| JavaScript | HTTP 200 and a JavaScript content type |
| MP4 | HTTP 200 and `video/mp4` |
| Thumbnail | HTTP 200 and `image/jpeg` |
| MP4 byte range | HTTP 206 and a `Content-Range` header |
| Missing page | HTTP 404 with the custom error HTML |

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| HTTP 403 | Confirm the exact bucket ARN, the public `s3:GetObject` statement, and effective Block Public Access settings. S3 can also return 403 for an object the caller lacks permission to read. |
| HTTP 404 on the homepage | Confirm `index.html` is at the bucket root and exactly matches the configured index document. |
| Page loads without styles | Check that `styles.css` is at the bucket root and has content type `text/css`. |
| Filters stay hidden | Confirm `app.js` was uploaded to the bucket root and check the browser console. |
| Photos are missing | Check that `media/signal-study.jpg` exists in S3 and that the browser can reach `storage.googleapis.com` for the Blender artwork and `images.unsplash.com` for the hero photo. |
| Video fails to play | Open the MP4 directly and check its key, content type, and byte-range response. |
| HTTPS fails | Use the HTTP bucket website endpoint. CloudFront can provide an HTTPS frontend. |

## Practice

Add a film card in `site/index.html` with a unique `data-title`, a `.save` button, a `data-play` link to the MP4, and a `data-genre` that matches an existing genre filter. Upload the updated index and verify it appears under both **All** and its genre. Search for its title, save it, reload the page, and remove it from **My list**.

## Check each title

Open each of the five titles and verify the card thumbnail, matching player poster, dialog title, playback, seeking, and the direct MP4 link. Close the player between titles and check that playback stops. The four open movies require browser access to `storage.googleapis.com`.
