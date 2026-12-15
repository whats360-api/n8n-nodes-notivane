# قائمة فحص الجودة قبل أي نشر أو تعديل

مرجع إلزامي. أي نشر أو تعديل في المستودع ده يعدّي على البنود دي بالترتيب، والدليل يتسجل مع النشر. الملف ده اتكتب بعد سلسلة أخطاء في نشر 15 ديسمبر 2026 (مثال مش شغال، لينكات فاضية، تفاصيل داخلية في سجل النشر) عشان الأخطاء دي تتوقف قبل ما تتكرر.

- الحزمة: `n8n-nodes-notivane`
- المستودع: https://github.com/whats360-api/n8n-nodes-notivane
- آخر تحديث: 2026-12-16

## قاعدة الكلمة «تم»

«تم» مش معناها إن الملف موجود. معناها إنه اتنفّذ واشتغل، وفيه دليل مكتوب. لو مفيش دليل، الجملة الصح: «الملف موجود، لسه ما اتجربش».

كل بوابة تحت ليها حاجتين: **إزاي تتحقق** و**الدليل المطلوب**. البوابة ما تتقفلش غير بالدليل.

---

## 1. أي مثال أو إعداد أو ملف JSON بيتستورد ويتنفّذ فعليًا قبل الإعلان عنه

**إزاي تتحقق**

1. تأكد إن الـJSON سليم: `jq . docs/examples/notivane-workflow.json`
2. تأكد إن كل `type` في الملف مسجّل في `package.json` (`n8n-nodes-notivane.notivane` و `n8n-nodes-notivane.notivaneTrigger`).
3. استورد الملف في نسخة n8n شغالة (محلي أو تجريبي) عن طريق Import from File.
4. شغّله بـ Execute Workflow على بيانات حقيقية أو webhook تجريبي.
5. افتح Executions واقرأ رقم التنفيذ وحالته.
6. لو المثال محتاج اعتماد أو رقم، استخدم placeholders وسجّل إن التجربة اتعملت على بيانات تجريبية.

**الدليل المطلوب**

- رقم التنفيذ + حالته (Success أو Failed) + لقطة من صفحة التنفيذ.
- ممنوع: «الملف موجود» أو «الـJSON صالح» كدليل لوحده.

---

## 2. كل اسم بارامتر في الأمثلة والوثائق يطابق كود النود بالحرف

**إزاي تتحقق**

- استخرج الأسماء من الكود:
  `grep -ohE "name: '[A-Za-z]+'" nodes/Notivane/*.node.ts | sort -u`
- استخرج المفاتيح من كل مثال:
  `jq -r '.. | objects | keys[]?' docs/examples/*.json | sort -u`
- قارن القايمتين. أي مفتاح في المثال مش موجود في الكود = خطأ يتصلح قبل النشر.
- راجع كذلك `*.node.json` (اسم النود وأقسام التوثيق) و `docs/en/*.md` و `README.md`.

**البارامترات الحالية (مرجع سريع، مصدرها الكود)**

| المجال | الأسماء |
| --- | --- |
| مشترك | `resource` (`message` أو `instance`)، `operation` |
| الرسائل | `jid`، `message`، `imageUrl`، `videoUrl`، `audioUrl`، `documentUrl`، `additionalFields.caption` |
| النداء العام | `endpoint`، `method` (`GET` أو `POST`)، `queryParameters.parameter[].name`، `queryParameters.parameter[].value`، `body` |
| الأجهزة | `newInstanceId`، `newInstanceName` |
| الاعتماد | `accessToken`، `instanceId` |

**الدليل المطلوب**

- ناتج المقارنة: مفاتيح المثال مقابل أسماء الكود، وتأكيد إن كل مفتاح لقى مقابل.

---

## 3. كل لينك في الوثائق والـREADME بيتفتح ويتضغط ويتأكد

**إزاي تتحقق**

1. استخرج اللينكات: `grep -ohE 'https?://[^ )"<>]+' README.md docs/en/*.md | sort -u`
2. لكل لينك: `curl -sS -L -o /dev/null -w '%{http_code} %{url_effective}\n' "<url>"` وتأكد إنه 200 ومش ريدايركت لصفحة تانية غير المقصودة.
3. افتح اللينك في المتصفح كمان، مش curl بس، واتأكد إن الصفحة اللي فتحت هي المقصودة.
4. الـanchors (زي `#credentials`) بتتأكد بالضغط عليها في المتصفح. curl بيرجع 200 للصفحة كلها حتى لو الـanchor مش موجود.
5. اتأكد إن مفيش نص شكله لينك ومش قابل للضغط (autolink في ماركداون بيطلع لينك، لكن نص عادي بين قوسين مش لينك).
6. خد بالك من الفرق: صفحة npm بتعرض README النسخة المنشورة، فتعديل الـREADME في المستودع مش بيغيّر صفحة npm غير بعد نشر جديد.

**الدليل المطلوب**

- جدول: اللينك → كود الحالة → اللي ظهر فعلًا على الصفحة.

---

## 4. فحص الحزمة المنشورة نفسها (tarball من npm) قبل أي إعلان

**إزاي تتحقق**

1. المنشور فعلًا: `npm view n8n-nodes-notivane dist.tarball`، نزّل اللينك، وافتحه بـ `tar -tzf`.
2. اللي هيتنشر: `npm pack --dry-run` وبعده `npm pack`، وافتح الـ`.tgz`.
3. لازم يكون جوه الحزمة: `dist/nodes/Notivane/Notivane.node.js`، `dist/nodes/Notivane/NotivaneTrigger.node.js`، `dist/credentials/NotivaneApi.credentials.js`، الأيقونات، `package.json`، `README.md`، `LICENSE.md`.
4. ممنوع يكون جوه الحزمة: `.env`، توكنات، ملفات مصدر زيادة عن اللازم، ملفات محلية أو مسودات.
5. طابق الأسماء في `package.json` (تحت `n8n.nodes` و `n8n.credentials`) مع الملفات اللي في `dist` جوه الحزمة.

**الدليل المطلوب**

- قايمة محتويات الـtarball (اسم الملف + الحجم) + رقم النسخة اللي اتفحصت + تاريخ الفحص.

---

## 5. فحص أسرار قبل أي push

**إزاي تتحقق**

1. الملفات الحالية:
   `grep -rnaE 'ghp_|github_pat_|npm_[A-Za-z0-9]{20,}|ntv_|Bearer|AKIA|eyJ[A-Za-z0-9_-]{10,}|BEGIN [A-Z ]*PRIVATE KEY|password|secret|api[_-]?key|token' . --exclude-dir=.git --exclude-dir=node_modules`
2. التاريخ كله، مش آخر نسخة بس: `git log --all -p | grep -nE '<نفس الأنماط>'`
3. كل الملفات اللي عدّت في التاريخ: `git rev-list --objects --all` وبعدين `git cat-file -p` لكل blob، وافحص المحتوى.
4. الأرقام والإيميلات: `grep -rnaoE '(\+?20|0)1[0-9]{9}|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' . --exclude-dir=.git --exclude-dir=node_modules`
5. صنّف كل نتيجة: تسريب حقيقي / بيانات مسموحة / إنذار كاذب.
6. الرقم الشخصي الممنوع (مسجّل عند صاحب الطلب) **مش مكتوب في الملف ده عن قصد**، عشان الملف نفسه ما يبقاش تسريب. النمط في البند 4 بيلقط أي رقم موبايل مصري، وأي رقم شخصي يطلع في النتيجة = فشل البوابة.
7. المسموح في المستودع: `info@whats360.live`، ورقم الدعم التجاري المسجّل في `README.md` بس. أي إيميل أو رقم تاني يترفض أو يتحوّل placeholder.
8. في الأمثلة استخدم placeholders زي `201XXXXXXXXX@s.whatsapp.net`، ومش أرقام حقيقية.
9. `.env` وأي ملف إعدادات سرية: ممنوع يدخل المستودع، ولازم يكون في `.gitignore`.
10. لو لقيت تسريب: متكملش. أوقف، دوّر التوكن أو المفتاح، وبعدين نضّف التاريخ. الترتيب مهم: التدوير الأول.

**الدليل المطلوب**

- الأوامر اللي اتشغلت + ناتج البحث عن الأرقام الشخصية (لازم يطلع فاضي) + تصنيف كل نتيجة ظهرت.

---

## 6. تحديث سجل النشر وسجل المراجعة بعد كل تغيير

**إزاي تتحقق**

- `docs/publish-log.md`: التاريخ، النسخة، الروابط، وأي تغيير في الحالة أو في الأدلة.
- سجل المراجعة: حالة كل منصة أو نسخة وآخر فحص ليها.
- التحديث في نفس الكوميت أو كوميت بعده فورًا، مش «بعدين».

**الدليل المطلوب**

- الكوميت اللي فيه التحديث + اللينك اللي اتضاف.

---

## 7. مفيش «تم» على وجود ملف

**إزاي تتحقق**

- كل جملة فيها «تم» أو «done» لازم يكون وراها دليل: رقم تنفيذ، كود HTTP، لقطة، أو ناتج أمر.
- راجع التقرير قبل ما يتبعت، وشيل أي «تم» ملزوقة على مجرد وجود ملف.

**الدليل المطلوب**

- كل بند في تقرير النشر وراه دليله.

---

## 8. أي تعديل على مستودع عام: ممنوع أسماء داخلية أو مسارات خزنة أو تواريخ انتهاء توكنات

**إزاي تتحقق**

- ممنوع في المستودع العام: أسماء إدخالات الخزنة أو مساراتها، أسماء أدوات أو وكلاء داخلية، أسماء حسابات داخلية، IPs داخلية، تواريخ انتهاء توكنات، تفاصيل CI داخلية.
- المسموح: اسم الحساب العام على المنصة (زي مستخدم npm الظاهر على الصفحة العامة) واللينكات العامة.
- ابحث: `grep -rniE 'vault|خزنة|expires|expiry|token expires|internal' . --exclude-dir=.git --exclude-dir=node_modules`
- راجع الـdiff بعينك قبل الـpush: `git diff --staged`

**الدليل المطلوب**

- نتيجة البحث + ملاحظة إن الـdiff اتراجع سطر سطر.

---

## 9. راجع بصريًا أي مخرج مرئي (PDF أو صفحة) قبل التسليم

**إزاي تتحقق**

- اعرض الملف صفحة صفحة، مش بس تأكد إنه اتحفظ.
- PDF: `pdfinfo` لعدد الصفحات، وبعدين اعرض الصفحات كلها (`pdftoppm` أو عارض).
- صفحة ويب: افتحها في المتصفح على المقاس الحقيقي، وشوف فوق وتحت.
- تأكد من: العربي RTL صح، الأرقام واللينكات LTR، مفيش نص مقطوع أو خارج الصفحة، الخطوط ظاهرة، عدد الصفحات متوقع، مفيش صفحة فاضية، والصور والأيقونات مش متكسرة.

**الدليل المطلوب**

- لقطات للصفحات اللي اتراجعت + ملاحظة إيه اللي اتصلح.

---

## ترتيب التنفيذ قبل النشر

1. بناء الحزمة (`npm run build`) و`npm run lint`.
2. البوابات 1 و 2 (المثال والبارامترات).
3. البوابة 3 (اللينكات).
4. البوابة 4 (الـtarball).
5. البوابة 5 (الأسرار).
6. البوابة 8 (مراجعة المستودع العام).
7. البوابة 9 (المراجعة البصرية).
8. البوابة 6 (السجلين).
9. الـpush، وبعده افتح الملف على `main` على GitHub واتأكد إنه ظاهر، وسجّل الـcommit hash.
10. البوابة 7 (مفيش «تم» من غير دليل) على التقرير النهائي.

## توقيع الفحص

| البند | القيمة |
| --- | --- |
| التاريخ |  |
| النسخة |  |
| اللي نفّذ |  |
| رقم التنفيذ (البوابة 1) |  |
| لينك الـcommit |  |
| ملاحظات |  |

---
---

# Quality checklist before any publish or change

Mandatory reference. Every publish or change in this repository goes through these gates in order, and the evidence is recorded with the publish. It was written after a run of mistakes in the 15 December 2026 publish (an example that did not run, empty links, internal details in the publish log), so they stop before they repeat.

- Package: `n8n-nodes-notivane`
- Repository: https://github.com/whats360-api/n8n-nodes-notivane
- Last updated: 2026-12-16

## The word "done"

"Done" does not mean the file exists. It means the thing ran and worked, and there is written evidence. With no evidence, the honest sentence is: "the file exists, it has not been tested yet."

Each gate below has two parts: **how to check** and **required evidence**. A gate is not closed without the evidence.

---

## 1. Every example, config or JSON file is imported and actually run before it is announced

**How to check**

1. Confirm the JSON parses: `jq . docs/examples/notivane-workflow.json`
2. Confirm every `type` in the file is registered in `package.json` (`n8n-nodes-notivane.notivane` and `n8n-nodes-notivane.notivaneTrigger`).
3. Import the file into a running n8n instance (local or test) with Import from File.
4. Execute it with Execute Workflow, against real data or a test webhook.
5. Open Executions and read the execution number and its status.
6. If the example needs a credential or a number, use placeholders and note that the run used test data.

**Required evidence**

- Execution number and status (Success or Failed), plus a screenshot of the execution page.
- Not allowed: "the file exists" or "the JSON is valid" on its own.

---

## 2. Every parameter name in examples and docs matches the node code exactly

**How to check**

- Pull the names from the code:
  `grep -ohE "name: '[A-Za-z]+'" nodes/Notivane/*.node.ts | sort -u`
- Pull the keys from every example:
  `jq -r '.. | objects | keys[]?' docs/examples/*.json | sort -u`
- Compare the two lists. Any key in the example that is not in the code is a bug to fix before publishing.
- Check `*.node.json` (node name and documentation links), `docs/en/*.md` and `README.md` the same way.

**Current parameters (quick reference, source is the code)**

| Area | Names |
| --- | --- |
| Shared | `resource` (`message` or `instance`), `operation` |
| Messages | `jid`, `message`, `imageUrl`, `videoUrl`, `audioUrl`, `documentUrl`, `additionalFields.caption` |
| Universal call | `endpoint`, `method` (`GET` or `POST`), `queryParameters.parameter[].name`, `queryParameters.parameter[].value`, `body` |
| Devices | `newInstanceId`, `newInstanceName` |
| Credential | `accessToken`, `instanceId` |

**Required evidence**

- The comparison output: example keys against code names, confirming every key matched.

---

## 3. Every link in the docs and README is opened, clicked and confirmed

**How to check**

1. Extract the links: `grep -ohE 'https?://[^ )"<>]+' README.md docs/en/*.md | sort -u`
2. For each one: `curl -sS -L -o /dev/null -w '%{http_code} %{url_effective}\n' "<url>"` and confirm it is 200 and not redirected somewhere other than intended.
3. Open it in a browser too, not just curl, and confirm the page is the right one.
4. Check anchors (such as `#credentials`) by clicking them in the browser. curl returns 200 for the whole page even when the anchor does not exist.
5. Confirm nothing looks like a link but is not clickable (an autolink in Markdown renders as a link; plain text in brackets does not).
6. Mind the difference: the npm page renders the README from the published version, so fixing the README in the repository does not change the npm page until the next publish.

**Required evidence**

- A table: link, status code, and what the page actually showed.

---

## 4. Inspect the published package itself (the npm tarball) before announcing anything

**How to check**

1. What is actually published: `npm view n8n-nodes-notivane dist.tarball`, download that URL, open it with `tar -tzf`.
2. What will be published: `npm pack --dry-run`, then `npm pack`, and open the `.tgz`.
3. The tarball must contain: `dist/nodes/Notivane/Notivane.node.js`, `dist/nodes/Notivane/NotivaneTrigger.node.js`, `dist/credentials/NotivaneApi.credentials.js`, the icons, `package.json`, `README.md`, `LICENSE.md`.
4. The tarball must not contain: `.env`, tokens, extra source files, local files or drafts.
5. Match the paths in `package.json` (under `n8n.nodes` and `n8n.credentials`) against what is inside `dist` in the tarball.

**Required evidence**

- The tarball contents listing (file name and size), the version inspected, and the date of the inspection.

---

## 5. Secret scan before any push

**How to check**

1. The current files:
   `grep -rnaE 'ghp_|github_pat_|npm_[A-Za-z0-9]{20,}|ntv_|Bearer|AKIA|eyJ[A-Za-z0-9_-]{10,}|BEGIN [A-Z ]*PRIVATE KEY|password|secret|api[_-]?key|token' . --exclude-dir=.git --exclude-dir=node_modules`
2. All of history, not just the last version: `git log --all -p | grep -nE '<same patterns>'`
3. Every file that ever existed: `git rev-list --objects --all`, then `git cat-file -p` each blob and scan its content.
4. Phone numbers and emails: `grep -rnaoE '(\+?20|0)1[0-9]{9}|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' . --exclude-dir=.git --exclude-dir=node_modules`
5. Classify every hit: real leak, allowed data, or false positive.
6. The forbidden personal number is **deliberately not written in this file**, so the file itself is not a leak. The pattern in step 4 catches any Egyptian mobile number, and any personal number in the result fails the gate.
7. Allowed in the repository: `info@whats360.live`, and the business support number already in `README.md`. Any other email or number is rejected or turned into a placeholder.
8. In examples use placeholders such as `201XXXXXXXXX@s.whatsapp.net`, never real numbers.
9. `.env` and any secret config file must never enter the repository, and must be in `.gitignore`.
10. If you find a leak: stop. Rotate the token or key first, then clean history. The order matters.

**Required evidence**

- The commands run, the result of the phone number search (it must be empty), and the classification of every hit.

---

## 6. Update the publish log and the review log after every change

**How to check**

- `docs/publish-log.md`: date, version, links, and any change in status or evidence.
- The review log: the state of each platform or version and when it was last checked.
- Record it in the same commit or the one right after, never "later".

**Required evidence**

- The commit that contains the update, plus the link that was added.

---

## 7. No "done" attached to a file existing

**How to check**

- Every sentence with "done" or "تم" carries evidence behind it: an execution number, an HTTP status, a screenshot, or command output.
- Read the report before it goes out and remove any "done" stuck onto a file that merely exists.

**Required evidence**

- Every line of the publish report has its evidence next to it.

---

## 8. Any change to a public repository: no internal names, vault paths or token expiry dates

**How to check**

- Not allowed in a public repository: vault entry names or paths, internal tool or agent names, internal account names, internal IPs, token expiry dates, internal CI details.
- Allowed: a public platform account name (such as the npm user shown on the public page) and public links.
- Search: `grep -rniE 'vault|خزنة|expires|expiry|token expires|internal' . --exclude-dir=.git --exclude-dir=node_modules`
- Read the diff with your own eyes before the push: `git diff --staged`

**Required evidence**

- The search result, plus a note that the diff was read line by line.

---

## 9. Review any visual output (PDF or page) with your own eyes before delivery

**How to check**

- Look at every page, not just confirm the file was saved.
- PDF: `pdfinfo` for the page count, then render every page (`pdftoppm` or a viewer).
- Web page: open it in a browser at real size and look at the top and the bottom.
- Confirm: Arabic is RTL and correct, numbers and links are LTR, no text cut off or outside the page, fonts render, page count is as expected, no blank page, and images and icons are not broken.

**Required evidence**

- Screenshots of the pages reviewed, plus a note of what was fixed.

---

## Order of work before a publish

1. Build the package (`npm run build`) and run `npm run lint`.
2. Gates 1 and 2 (the example and the parameter names).
3. Gate 3 (links).
4. Gate 4 (the tarball).
5. Gate 5 (secrets).
6. Gate 8 (public repository review).
7. Gate 9 (visual review).
8. Gate 6 (both logs).
9. Push, then open the file on `main` on GitHub to confirm it is there, and record the commit hash.
10. Gate 7 (no "done" without evidence) on the final report.

## Sign-off

| Field | Value |
| --- | --- |
| Date |  |
| Version |  |
| Checked by |  |
| Execution number (gate 1) |  |
| Commit link |  |
| Notes |  |
