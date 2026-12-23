# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> CIS Controls Roadmap Tool

<!-- film -->
![Ten seconds of the tool: invented clinics mark how far two controls have come, and their plan appears in three dated phases](docs/about/flow.gif)

Mark how far you have come on the CIS Controls and get a plan with phases and dates.

**[Open it](https://siteq8.github.io/cis-controls-tool/)** | [How it works](https://siteq8.github.io/cis-controls-tool/about/) | [بالعربية](#بالعربية)
<!-- /film -->

Mark how far each of the 18 CIS Controls (version 8.1) has come in your organization and get a plan in phases, each with a start and an end. It runs in the browser, in English and Arabic, and nothing you enter leaves the page.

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
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Kuwait gave its institutions 18 months to meet the national baseline, until 5 October 2027. Appendix D of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), lays that work out in six parts of three months.

CIS Controls Roadmap Tool is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
![عشر ثوان من الأداة، عيادات مختلقة تحدد أين وصلت في ضابطين فتظهر خطتها في ثلاث مراحل بتواريخها](docs/about/flow-ar.gif)

حدد أين وصلت في ضوابط CIS، وخذ خطة بمراحل وتواريخ.

**[افتحها](https://siteq8.github.io/cis-controls-tool/)** | [شرحها](https://siteq8.github.io/cis-controls-tool/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

يذكر الفصل الرابع من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) أن مهلة الجهات في الكويت للالتزام بالضوابط الوطنية الأساسية 18 شهرا، وهي إحدى المدد التي تختارها في الأداة.

&rlm;CIS Controls Roadmap Tool من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## License

The code is under the [MIT License](LICENSE). The texts of the CIS Controls belong to the Center for Internet Security, see [NOTICE.md](NOTICE.md).
