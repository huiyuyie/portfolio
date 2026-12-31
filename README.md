# Huiyu Yie | Data Science & Economics

**[Visit my portfolio](https://huiyuyie.github.io/portfolio/)** · [Projects](https://huiyuyie.github.io/portfolio/projects/) · [Resume](https://huiyuyie.github.io/portfolio/resume/) · [LinkedIn](https://www.linkedin.com/in/huiyuyie/)

I’m Huiyu (Elsa) Yie, a Data Science and Mathematics–Economics student at UC San Diego. I build AI tools for real estate and credit risk, and I use econometrics to study how technology relates to wages.

## Selected work

- **[Conversational AI at Butterflo](https://huiyuyie.github.io/portfolio/resume/#butterflo-ai)** — I built the Vertex AI chatbot now used in Butterflo’s Preferences feature. It asks follow-up questions and turns investors’ answers into structured profiles.
- **[Transaction classification with Prism Data](https://huiyuyie.github.io/portfolio/resume/#prism)** — For my industry capstone, I trained a fastText classifier to categorize bank transaction descriptions for credit risk modeling. It reached 78% accuracy in preliminary testing.
- **[California home prices](https://github.com/huiyuyie/California-House-Price-Prediction)** — I modeled price per square foot using 68,000 home sales. The model tended to undervalue homes above $3 million, even with an overall R² of about 0.88.
- **[Mapping U.S. warming](https://huiyuyie.github.io/interactive_visualization/)** — Explore how projected temperatures change across the U.S. under different emissions scenarios. Our interactive map earned a UC San Diego DSC 106 Best Project Award, placing in the top 4 of 69 projects.

## Economics honors thesis

**[AI Hubs and the High–Mid Wage Gap in U.S. Metropolitan Areas](https://huiyuyie.github.io/portfolio/resume/#thesis)**

Did the wage gap between high- and middle-paying occupations widen faster in AI hubs after 2022? I analyzed wage data from 364 U.S. metropolitan areas between 2018 and 2024. The gap was larger in AI hubs, but I found no statistically significant evidence that it widened faster there after 2022.

[Read the paper (PDF)](https://drive.google.com/file/d/1X9xY1LWm-DMsYUWPmqDAnD1rGTYuLXG8/view?usp=drive_link) · [See UC San Diego’s ECON 191 standout papers](https://sites.google.com/site/ec191cullen/prior-papers)

## About this repository

I built the site with HTML, CSS and JavaScript and host it on GitHub Pages. The homepage and project gallery share [one project list](lib/projects.json). The first three entries appear on the homepage. The [site history visualization](https://huiyuyie.github.io/portfolio/meta/) uses D3.js and Scrollama to explore the site’s early development.

To preview the site locally, run the following command from the repository root and open [localhost:8000](http://localhost:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```
