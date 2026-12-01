# Verification and troubleshooting

## Terminal checks

Copy the HTTP website endpoint from the console and omit the trailing slash.

~~~bash
SITE_URL='http://replace-with-your-bucket-website-endpoint'
curl -I "$SITE_URL/"
curl -I "$SITE_URL/styles.css"
curl -I "$SITE_URL/media/signal-study.mp4"
curl -sS -D - -o /dev/null -H 'Range: bytes=0-1023' "$SITE_URL/media/signal-study.mp4"
curl -i "$SITE_URL/missing-page"
~~~

| Check | Expected result |
| --- | --- |
| Home page | HTTP 200 and `text/html` |
| Stylesheet | HTTP 200 and `text/css` |
| MP4 | HTTP 200 and `video/mp4` |
| MP4 byte range | HTTP 206 and a `Content-Range` header |
| Missing page | HTTP 404 with the custom error HTML |

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| HTTP 403 | Confirm the exact bucket ARN, the public `s3:GetObject` statement, and effective Block Public Access settings. S3 can also return 403 for an object the caller lacks permission to read. |
| HTTP 404 on the homepage | Confirm `index.html` is at the bucket root and exactly matches the configured index document. |
| Page loads without styles | Check that `styles.css` is at the bucket root and has content type `text/css`. |
| Video fails to play | Open the MP4 directly and check its key, content type, and byte-range response. |
| HTTPS fails | Use the HTTP bucket website endpoint. CloudFront can provide an HTTPS frontend. |

## Practice

Upload another original MP4 under `media/`. Add a heading and a second `video` element with the new file path in `site/index.html`. Upload the updated index and confirm both videos play.
