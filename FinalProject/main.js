<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  >

  <meta
    name="description"
    content="Explore temperature anomalies across eight countries from 1961 to 2024, comparing long-term patterns with year-to-year changes."
  >

  <title>Uneven Warming — Final Project</title>

  <link rel="stylesheet" href="./style.css">
  <script type="module" src="./main.js"></script>

  <style>
    .page-navigation {
      display: flex;
      flex-wrap: wrap;
      gap: 10px 20px;
      margin-top: 24px;
      font-size: 0.9rem;
    }

    .reading-guide {
      margin: 22px 0;
      padding-left: 24px;
      color: var(--muted);
    }

    .reading-guide li {
      margin-bottom: 10px;
    }

    .reading-guide strong {
      color: var(--text);
    }

    .chart-card {
      scroll-margin-top: 24px;
    }

    .takeaway {
      font-size: 1.15rem;
      line-height: 1.8;
    }

    .demo-list {
      display: grid;
      gap: 16px;
      margin-top: 22px;
    }

    .demo-item {
      padding: 20px;
      border: 1px solid var(--border, #e7dfed);
      border-radius: 12px;
      background: var(--surface, #ffffff);
    }

    .demo-item h3 {
      margin: 0 0 8px;
      font-size: 1.1rem;
    }

    .demo-item p {
      margin: 0 0 12px;
      color: var(--muted, #686174);
      font-size: 0.9rem;
    }

    .demo-button {
      display: inline-block;
      padding: 11px 18px;
      border: 1px solid #7541a6;
      border-radius: 9px;
      background: #7541a6;
      color: #ffffff;
      font-weight: 700;
      text-decoration: underline;
      text-underline-offset: 4px;
    }

    .demo-button:hover {
      background: #60338b;
      color: #ffffff;
    }

    .demo-button.secondary {
      background: #f1ebf7;
      color: #60338b;
    }

    .demo-button.secondary:hover {
      background: #e7dcef;
      color: #60338b;
    }

    .demo-button:focus-visible {
      outline: 3px solid #cb598e;
      outline-offset: 4px;
    }

    @media print {
      .page-navigation {
        display: none;
      }

      .demo-item {
        break-inside: avoid;
      }

      .demo-button,
      .demo-button.secondary {
        background: none;
        color: black;
        border: 0;
        padding: 0;
      }
    }
  </style>
</head>

<body>
  <main>
    <header>
      <p class="eyebrow">
        DSC 209R · Final Project
      </p>

      <h1>Uneven Warming</h1>

      <p class="subtitle">
        If countries share a warming trend, do their temperatures
        also change together from year to year?
      </p>

      <p class="author">
        Negar Ashktorab · Individual project
      </p>

      <nav class="page-navigation" aria-label="Page navigation">
        <a href="#visualizations-heading">Explore the charts</a>
        <a href="#dataset-heading">Data and methods</a>
        <a href="#design-heading">Design decisions</a>
        <a href="#takeaway-heading">Main takeaway</a>
        <a href="#demo-heading">Video demonstrations</a>

        <a
          href="https://github.com/negar12101/portfolio/tree/main/FinalProject"
        >
          Source code
        </a>
      </nav>

      <p>
        <a
          href="https://youtu.be/DIi_4bRAJlM"
          target="_blank"
          rel="noopener noreferrer"
        >
          Final demo — 2 minutes
        </a>
        ·
        <a
          href="https://youtu.be/1YgZ_ShKHPA"
          target="_blank"
          rel="noopener noreferrer"
        >
          Extended demo — 3 minutes
        </a>
      </p>
    </header>

    <section aria-labelledby="overview-heading">
      <h2 id="overview-heading">
        One long-term pattern, different annual experiences
      </h2>

      <p>
        A summary line can reveal a broad trend while hiding
        differences between countries. This project examines
        temperature anomalies across eight selected countries
        from 1961 to 2024.
      </p>

      <p>
        It separates two questions: how do long-term temperature
        patterns differ, and how closely do annual changes move
        together? These questions are related, but they are not
        interchangeable.
      </p>

      <p>
        The visualization is intended for readers who want to
        explore these distinctions without calculating statistics
        or working directly with the source spreadsheet.
      </p>

      <ol class="reading-guide">
        <li>
          <strong>Start with the overall pattern.</strong>
          Compare the selected-country average with the
          individual country panels.
        </li>

        <li>
          <strong>Compare longer periods.</strong>
          Use the decade heatmap and paired period averages
          to examine changes across time.
        </li>

        <li>
          <strong>Investigate association.</strong>
          In the correlation matrix, switch between annual
          anomalies and year-to-year changes.
        </li>

        <li>
          <strong>Explore individual years.</strong>
          Play or manually move the timeline to inspect
          annual anomalies and rankings.
        </li>
      </ol>

      <p class="method-note">
        Key distinction: two countries can share a long-term
        upward pattern without experiencing the same annual
        increases and decreases.
      </p>
    </section>

    <section aria-labelledby="visualizations-heading">
      <h2 id="visualizations-heading">
        Explore the Temperature Patterns
      </h2>

      <p>
        The first four views provide context. Views five and six
        let you change the period, comparison measure, or year.
        Controls apply to their own view; they do not filter
        every chart on the page.
      </p>

      <p id="loading-status" role="status" aria-live="polite">
        Loading temperature data…
      </p>

      <noscript>
        <p>
          JavaScript is required to load the dataset and
          display the visualizations.
        </p>
      </noscript>

      <div class="chart-grid">
        <figure class="chart-card" id="view-overall">
          <figcaption>
            <h3>1. A Shared Pattern Across Selected Countries</h3>

            <p>
              Follow the unweighted annual mean anomaly of the
              same eight countries. This summarizes the selected
              records, not the world as a whole.
            </p>
          </figcaption>

          <div id="chart-trend" class="chart"></div>
        </figure>

        <figure
          class="chart-card country-comparison-card"
          id="view-countries"
        >
          <figcaption>
            <h3>2. Eight Countries, One Shared Scale</h3>

            <p>
              Compare country panels using identical axes.
              Annual observations show short-term variation;
              trailing 10-year averages provide a longer-term view.
            </p>
          </figcaption>

          <div id="chart-countries" class="chart"></div>
        </figure>

        <figure class="chart-card" id="view-decades">
          <figcaption>
            <h3>3. Temperature Change by Decade</h3>

            <p>
              Compare mean anomalies across countries and periods.
              The first period covers 1961–1969 and the last covers
              2020–2024; both are partial decades.
            </p>
          </figcaption>

          <div id="chart-heatmap" class="chart"></div>
        </figure>

        <figure class="chart-card" id="view-periods">
          <figcaption>
            <h3>4. Earlier and Recent Periods</h3>

            <p>
              Compare mean anomalies in 1961–1980 and 2005–2024.
              Both periods contain 20 years and retain the original
              1951–1980 anomaly baseline.
            </p>
          </figcaption>

          <div id="chart-periods" class="chart"></div>
        </figure>

        <figure class="chart-card" id="view-correlation">
          <figcaption>
            <h3>5. Do Countries Change Together?</h3>

            <p>
              Change the time period and switch between annual
              anomalies and year-to-year changes. Observe whether
              the strength or direction of the relationships changes.
            </p>
          </figcaption>

          <div id="chart-distribution" class="chart"></div>
        </figure>

        <figure class="chart-card" id="view-timeline">
          <figcaption>
            <h3>6. Warming Through Time</h3>

            <p>
              Play, pause, reset, or select a year to compare annual
              anomalies and country rankings. The temperature scale
              remains fixed across years.
            </p>
          </figcaption>

          <div id="chart-rates" class="chart"></div>
        </figure>
      </div>
    </section>

    <section aria-labelledby="dataset-heading">
      <h2 id="dataset-heading">Dataset and Scope</h2>

      <dl class="dataset-details">
        <div>
          <dt>Source</dt>
          <dd>
            IMF Climate Change Indicators Dashboard,
            using FAOSTAT data
          </dd>
        </div>

        <div>
          <dt>Measure</dt>
          <dd>
            Annual surface temperature anomaly relative
            to the 1951–1980 baseline
          </dd>
        </div>

        <div>
          <dt>Unit</dt>
          <dd>Degrees Celsius (°C)</dd>
        </div>

        <div>
          <dt>Time coverage</dt>
          <dd>1961–2024 · 64 years</dd>
        </div>

        <div>
          <dt>Original file dimensions</dt>
          <dd>231 rows and 74 columns</dd>
        </div>

        <div>
          <dt>Selected countries</dt>
          <dd>
            United States, Canada, Brazil, United Kingdom,
            Iran, India, China, and Australia
          </dd>
        </div>

        <div>
          <dt>Dataset</dt>
          <dd>
            <a href="./data/climate_temperature.csv" download>
              Download the supplied CSV
            </a>
          </dd>
        </div>

        <div>
          <dt>Previous work</dt>
          <dd>
            <a href="../Project3/index.html">
              Project 3: Temperature Change Explorer
            </a>
          </dd>
        </div>
      </dl>

      <p class="method-note">
        An anomaly measures a difference from a historical
        baseline, not an absolute temperature. A higher anomaly
        does not necessarily mean a country has a higher absolute
        temperature than another country.
      </p>

      <h3>Preparation and aggregation</h3>

      <p>
        The original CSV stores years in separate columns.
        The JavaScript converts these columns into numeric annual
        observations for each selected country. Validation requires
        complete observations for the eight selected records.
        Missing values are not replaced with zero.
      </p>

      <p>
        The annual summary gives each selected country equal weight.
        Country size and population do not determine its contribution.
        Trailing 10-year averages require a complete window and begin
        in 1970. Period comparisons use 1961–1980 and 2005–2024,
        with 20 observations per country in each period.
      </p>

      <h3>Correlation analysis</h3>

      <p>
        Pearson correlation describes linear association.
        In annual-anomaly mode, it compares temperature anomalies
        across the chosen period. In year-to-year-change mode,
        it compares differences between consecutive annual values
        within the selected period.
      </p>

      <p>
        Correlations of anomaly levels may reflect shared time
        trends. Comparing annual changes addresses a different
        question about shorter-term variation, but does not remove
        every source of dependence. Correlation does not establish
        causation, equal warming rates, or statistical significance.
      </p>

      <h3>Scope and limitations</h3>

      <p>
        These eight countries illustrate different geographic settings
        but are not a representative sample of the world. Their
        unweighted mean is not a global temperature estimate.
        Results describe this selection and the chosen time period.
      </p>

      <p>
        Short intervals can emphasize temporary fluctuations.
        Averaging can conceal individual years, while rankings can
        draw attention away from the size of differences. Readers
        should compare the annual records, period summaries, and
        correlation views before drawing conclusions.
      </p>
    </section>

    <section aria-labelledby="design-heading">
      <h2 id="design-heading">Design Decisions</h2>

      <h3>Separate panels with shared axes</h3>

      <p>
        The country comparison uses separate panels rather than
        placing eight overlapping lines in one chart. Identical axes
        preserve comparability while making individual records easier
        to follow. Annual observations and trailing averages provide
        complementary views of variation and longer-term patterns.
      </p>

      <h3>Different views for different questions</h3>

      <p>
        Lines show change over time. The heatmap provides a compact
        comparison across countries and periods. Paired dots place
        earlier and recent averages on one quantitative scale.
        The correlation matrix summarizes pairwise relationships
        without requiring many separate scatterplots.
      </p>

      <h3>Interactions with a specific purpose</h3>

      <p>
        The correlation controls allow readers to test how results
        depend on the time window and the measure being compared.
        Switching from annual anomalies to annual changes is central
        to the question, rather than a decorative interaction.
      </p>

      <p>
        The timeline supports both animation and manual year
        selection. Pause and reset controls help readers inspect
        particular years and return to the beginning. Keeping the
        temperature scale fixed makes changes in bar length
        comparable across years.
      </p>

      <h3>Color, labeling, and layout</h3>

      <p>
        A restrained purple palette organizes the page, while legends
        explain the quantitative color encodings within charts.
        Labels retain units and identify the historical baseline.
        Full-width chart cards provide room for annotations and
        avoid uneven gaps between charts with different heights.
      </p>

      <h3>Alternatives and tradeoffs</h3>

      <p>
        A map would emphasize geography, but make detailed comparison
        of time series harder. A single multi-line chart would be
        compact, but create overlap. Separate panels require more
        scrolling, while preserving a clearer view of each record.
        The six views therefore move from broad context to more
        focused comparisons.
      </p>
    </section>

    <section aria-labelledby="development-heading">
      <h2 id="development-heading">Development and Challenges</h2>

      <p>
        This project extends the Project 3 Temperature Change
        Explorer into a more focused comparison of long-term
        patterns and annual variation. The implementation uses
        D3, a static CSV file, and a webpage that can be hosted
        through GitHub Pages.
      </p>

      <p>
        The design evolved from overlapping country lines toward
        separate panels with shared axes. The correlation matrix
        adds a distinction between annual anomaly levels and
        year-to-year changes, while the timeline provides a
        year-by-year comparison.
      </p>

      <p>
        A central design challenge is explaining that long-term
        warming, annual variability, and correlation answer
        different questions. The page addresses this through
        a reading guide, chart captions, and methodological notes.
        The views remain independently controlled; they are not
        synchronized through a shared time selection.
      </p>
    </section>

    <section aria-labelledby="takeaway-heading">
      <h2 id="takeaway-heading">Main Takeaway</h2>

      <p class="takeaway">
        A shared long-term warming pattern does not mean
        that countries experience identical annual changes.
      </p>

      <p>
        The shared-scale country panels make differences in the
        records visible. Switching between anomaly levels and
        year-to-year changes lets readers investigate whether
        apparent similarity depends on the question being asked.
        The timeline adds another perspective by showing how
        annual comparisons change over time.
      </p>

      <p>
        Interpret each result in the context of its measure,
        time window, and selected countries. No single average,
        ranking, or correlation captures the entire record.
      </p>
    </section>

    <section aria-labelledby="demo-heading">
      <h2 id="demo-heading">Video Demonstrations</h2>

      <div class="demo-list">
        <article class="demo-item">
          <h3>Final Demo — 2 minutes</h3>

          <p>
            The short demonstration prepared for the
            final submission.
          </p>

          <a
            class="demo-button"
            href="https://youtu.be/DIi_4bRAJlM"
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch final demo — 2 minutes ↗
          </a>
        </article>

        <article class="demo-item">
          <h3>Extended Demo — 3 minutes</h3>

          <p>
            The earlier, longer demonstration, retained
            as supplementary material.
          </p>

          <a
            class="demo-button secondary"
            href="https://youtu.be/1YgZ_ShKHPA"
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch extended demo — 3 minutes ↗
          </a>
        </article>
      </div>
    </section>

    <footer>
      <p>
        Negar Ashktorab · DSC 209R · Final Project
      </p>

      <p>
        Source:
        <a href="https://climatedata.imf.org/">
          IMF Climate Change Indicators
        </a>,
        using FAOSTAT data.
      </p>

      <p>
        The visualizations describe temperature anomalies and
        statistical associations. They do not establish the
        causes of country differences.
      </p>

      <p>
        <a
          href="https://github.com/negar12101/portfolio/tree/main/FinalProject"
        >
          Project source code
        </a>
        ·
        <a href="https://youtu.be/DIi_4bRAJlM">
          Final demo — 2 minutes
        </a>
        ·
        <a href="https://youtu.be/1YgZ_ShKHPA">
          Extended demo — 3 minutes
        </a>
      </p>
    </footer>
  </main>
</body>
</html>