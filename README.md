<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="CIS Controls Roadmap Tool">
  </picture>
</p>
<!-- /logo -->

# CIS Controls Roadmap Tool

Mark how far each of the 18 CIS Controls (version 8.1) has come in your organization and get a plan in phases, each with a start and an end. It runs in the browser, in English and Arabic, and nothing you enter leaves the page.

Use it at https://siteq8.github.io/cis-controls-tool/

![The first page, with an example plan for a financial organization that aims at IG2 within 12 months](docs/about/shot-en.webp)

## How the plan is made

1. **The sector** decides which controls come first: six for each of the eight sectors in the list.
2. **The target group** decides what is included: 56 safeguards for IG1, 130 for IG2 and 153 for IG3.
3. **The state of each control** says how much of it is left. A control in progress counts as half done, and what is done is counted from the IG1 safeguards upwards.
4. **What is left** falls into at most four phases: IG1 in the controls the sector puts first, IG1 in the other controls, what IG2 adds, and what IG3 adds.
5. **The duration**, from 3 to 36 months, is shared between the phases by the number of safeguards in each. Inside a phase the controls that need less effort come first.

## What you take away

- A report to print or save as PDF, with the score, the phases and a table of the controls.
- The same table as a CSV file.
- A JSON file with all your work, which the tool opens again later. The page stores nothing by itself.

The [user guide](USER_GUIDE.md) goes through the pages one by one.

## Run it locally

```bash
git clone https://github.com/SiteQ8/cis-controls-tool.git
cd cis-controls-tool
python3 -m http.server --directory docs 8000
```

Then open http://localhost:8000. There is no build step and nothing to install.

## Limits

- The priorities of each sector and the effort of each control are estimates by the author, not by CIS. They are at the top of [docs/app.js](docs/app.js), where you can change them.
- The time is shared by counting safeguards. One that needs a purchase takes longer than one that needs a setting, so go over the dates with the people who will do the work.
- The state is set for a whole control. To record each of the 153 safeguards use the [CIS Audit Tool](https://siteq8.github.io/CIS-Audit-Tool/), and to read what a control asks for use the [CIS Controls Platform](https://siteq8.github.io/cis-controls-platform/).

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

CIS Controls Roadmap Tool is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). If a compliance window is extended or cut, the plan is worked out again for the new length, and the book gets a timetable to match. It adds:

- A plan over 18 months, the window Kuwait gives for its national baseline (chapter 3, National Cybersecurity Governance)
- The dates a treatment plan needs beside its owners and its budget (chapter 5, Principles of Security Engineering and Risk)
- A short report that tells management where the work stands and when it ends (chapter 21, People, Culture and Workforce)

The [About page](https://siteq8.github.io/cis-controls-tool/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

أداة في المتصفح لمن يقود برنامج الأمن في مؤسسته، يحدد فيها إلى أين وصل كل ضابط من ضوابط CIS فترتب له ما بقي في مراحل بتواريخ.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

إذا مددت مهلة الالتزام أو قصرت أعيد حساب الخطة على المدة الجديدة، فيكون للكتاب جدول زمني يناسبها.

- الجدول الزمني الذي تحتاج إليه خطة المعالجة في سجل المخاطر (الفصل 3، إدارة المخاطر)
- خطة على 18 شهرا، وهي مهلة الالتزام بالضوابط الوطنية الأساسية في الكويت (الفصل 4، الحوكمة والسياسات والأطر والامتثال)
- تقرير قصير يجيب الإدارة عن سؤالها: أين نحن ومتى ننتهي (الفصل 4، الحوكمة والسياسات والأطر والامتثال)

في [صفحة عن الأداة](https://siteq8.github.io/cis-controls-tool/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

The code is under the [MIT License](LICENSE). The texts of the CIS Controls belong to the Center for Internet Security, see [NOTICE.md](NOTICE.md).
