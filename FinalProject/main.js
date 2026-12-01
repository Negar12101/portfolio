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
    content="Explore temperature anomalies across eight countries from 1961 to 2024 and compare long-term patterns with year-to-year changes."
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
      padding-left: 24px;
      color: var(--muted, #686174);
    }

    .reading-guide li {
      margin-bottom: 10px;
    }

    .reading-guide strong {
      color: var(--text, #292339);
    }

    section,
    .chart-card {
      scroll-margin-top: 24px;
    }

    .takeaway {
      font-size: 1.15rem;
      line-height: 1.8;
    }

    .video-wrapper {
      width: 100%;
      max-width: 900px;
      margin-top: 24px;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      border: 1px solid var(--border, #e7dfed);
      border-radius: 14px;
      background: #15121b;
    }

    .video-wrapper iframe {
      display: block;
      width: 100%;
      height: 100%;
      border: 0;
    }

    .demo-link {
      display: inline-block;
      margin-top: 16px;
      padding: 12px 20px;
      border-radius: 10px;
      background: var(--purple, #7541a6);
      color: #ffffff;
      font-weight: 600;
      text-decoration: none;
    }

    .demo-link:hover {
      background: var(--purple-dark, #60338b);
      color: #ffffff;
    }

    @media print {
      .page-navigation,
      .video-wrapper {
        display: none;
      }

      .demo-link {
        padding: 0;
        background: none;
        color: inherit;
        text-decoration: underline;
      }
    }
  </style>
</head>

<body>
  <main>
    <header>
      <p class="eyebrow">DSC 209R · Final Project</p>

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
        <a href="#demo-heading">Video demo</a>

        <a
          href="https://github.com/negar12101/portfolio/tree/main/FinalProject"
        >
          Source code
        </a>
      </nav>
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
        These records allow comparisons of long-term warming,
        but a similar long-term direction does not guarantee
        similar annual fluctuations. Therefore, the project
        separates two questions: how do longer-term patterns
        differ, and how closely do annual changes move together?
      </p>

      <p>
        The project is intended for readers who want to explore
        these distinctions without calculating statistics or
        working directly with the source spreadsheet.
      </p>

      <ol class="reading-guide">
        <li>
          <strong>Start with the overall pattern.</strong>
          Compare the selected-country average with individual
          country panels.
        </li>

        <li>
          <strong>Compare longer periods.</strong>
          Examine decade averages and the earlier-versus-recent
          period comparison.
        </li>

        <li>
          <strong>Investigate association.</strong>
          Switch between annual anomalies and year-to-year
          changes in the correlation matrix.
        </li>

        <li>
          <strong>Explore individual years.</strong>
          Play or manually move the timeline to inspect annual
          anomalies and rankings.
        </li>
      </ol>

      <p class="method-note">
        Two countries can share a long-term upward pattern
        without experiencing the same annual increases
        and decreases.
      </p>
    </section>

    <section aria-labelledby="visualizations-heading">
      <h2 id="visualizations-heading">
        Explore the Temperature Patterns
      </h2>

      <p>
        The first four views provide context. Views five and six
        let you change the period, comparison measure, or year.
        Each control applies only to its own view.
      </p>

      <p id="loading-status" role="status" aria-live="polite">
        Loading temperature data…
      </p>

      <noscript>
        <p>
          Enable JavaScript to load the data and display
          the visualizations.
        </p>
      </noscript>

      <div class="chart-grid">
        <figure class="chart-card" id="view-overall">
          <figcaption>
            <h3>1. A Shared Pattern Across Selected Countries</h3>

            <p>
              Follow the unweighted annual mean anomaly of
              the same eight countries. This is a summary
              of selected records, not a global average.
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
              trailing 10-year averages show longer-term patterns.
            </p>
          </figcaption>

          <div id="chart-countries" class="chart"></div>
        </figure>

        <figure class="chart-card" id="view-decades">
          <figcaption>
            <h3>3. Temperature Change by Decade</h3>

            <p>
              Compare period means across countries.
              The first and last periods cover 1961–1969
              and 2020–2024, respectively.
            </p>
          </figcaption>

          <div id="chart-heatmap" class="chart"></div>
        </figure>

        <figure class="chart-card" id="view-periods">
          <figcaption>
            <h3>4. Earlier and Recent Periods</h3>

            <p>
              Compare mean anomalies in 1961–1980 and 2005–2024.
              Both periods contain 20 years and retain the
              original 1951–1980 anomaly baseline.
            </p>
          </figcaption>

          <div id="chart-periods" class="chart"></div>
        </figure>

        <figure class="chart-card" id="view-correlation">
          <figcaption>
            <h3>5. Do Countries Change Together?</h3>

            <p>
              Change the period and switch between annual
              anomalies and year-to-year changes to investigate
              how the relationships depend on the comparison.
            </p>
          </figcaption>

          <div id="chart-distribution" class="chart"></div>
        </figure>

        <figure class="chart-card" id="view-timeline">
          <figcaption>
            <h3>6. Warming Through Time</h3>

            <p>
              Play, pause, reset, or select a year to compare
              annual anomalies and rankings on a fixed
              temperature scale.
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
        An anomaly is a difference from a historical baseline,
        not an absolute temperature. A higher anomaly does
        not necessarily mean a country has a higher absolute
        temperature than another country.
      </p>

      <h3>Preparation and aggregation</h3>

      <p>
        The CSV stores years in separate columns. JavaScript
        converts them into numeric annual observations for
        each selected country. Validation requires complete
        observations for the eight selected records.
        Missing values are not replaced with zero.
      </p>

      <p>
        The annual summary gives each country equal weight.
        Country size and population do not determine its
        contribution. Trailing 10-year averages include the
        displayed year and the preceding nine years, beginning
        in 1970. Period comparisons use two 20-year periods:
        1961–1980 and 2005–2024.
      </p>

      <h3>Correlation analysis</h3>

      <p>
        Pearson correlation describes linear association.
        Annual-anomaly mode compares the observed anomaly
        levels across the selected period. Year-to-year-change
        mode compares differences between consecutive values
        within that period.
      </p>

      <p>
        A 64-year interval provides 64 anomaly observations
        but 63 consecutive-year changes. The controls require
        a period of at least 10 years. Invalid entries leave
        the last valid matrix visible with an explanatory message.
      </p>

      <p class="method-note">
        Correlations of anomaly levels can reflect shared time
        trends. Annual differences address shorter-term variation
        but do not remove every source of dependence.
        Correlation does not establish causation or equal warming
        rates. No statistical significance claims are made.
      </p>

      <h3>Scope and limitations</h3>

      <p>
        The eight countries illustrate different geographic
        settings but are not a representative world sample.
        Their unweighted mean is not a global temperature
        estimate. Results depend on the selected countries,
        time window, and measure.
      </p>

      <p>
        Short periods can emphasize temporary fluctuations.
        Averaging can conceal individual years, and rankings
        can distract from the magnitude of differences.
        Compare the annual records, period summaries, and
        correlation views before drawing conclusions.
      </p>
    </section>

    <section aria-labelledby="design-heading">
      <h2 id="design-heading">Design Decisions</h2>

      <h3>Country panels with shared axes</h3>

      <p>
        Separate panels reduce the overlap produced by eight
        lines in one chart. Identical axes support comparison,
        while annual observations and trailing averages separate
        short-term variation from longer-term patterns.
      </p>

      <h3>Encodings matched to the question</h3>

      <p>
        Lines show change over time. The heatmap provides a
        compact country-by-period comparison. Paired dots place
        earlier and recent means on one quantitative scale.
        The matrix summarizes pairwise correlations without
        requiring many separate scatterplots.
      </p>

      <h3>Purposeful interactions</h3>

      <p>
        The correlation controls let readers investigate how
        results depend on the period and comparison measure.
        Switching to annual changes addresses a different
        question from comparing anomaly levels.
      </p>

      <p>
        Timeline playback shows changing annual comparisons.
        Manual year selection and pause allow closer inspection.
        A fixed temperature scale preserves comparability
        across years, and Reset returns to the beginning.
      </p>

      <h3>Color, labels, and layout</h3>

      <p>
        A restrained purple palette organizes the page.
        Legends explain chart colors, and labels identify
        units and the historical baseline. Full-width cards
        leave room for charts and explanatory annotations.
      </p>

      <h3>Alternatives and tradeoffs</h3>

      <p>
        A map would emphasize geography but make detailed
        temporal comparison harder. A multi-line chart would
        use less space but create more overlap. Separate
        panels require more scrolling while keeping individual
        records easier to follow.
      </p>
    </section>

    <section aria-labelledby="development-heading">
      <h2 id="development-heading">
        Development and Challenges
      </h2>

      <p>
        This project extends the Project 3 Temperature Change
        Explorer into a focused comparison of long-term
        patterns and annual variation. It uses D3, a static
        CSV file, and GitHub Pages.
      </p>

      <p>
        The design evolved from overlapping country lines
        toward separate panels with shared axes. The
        correlation matrix distinguishes anomaly levels
        from annual changes, while the timeline supports
        year-by-year comparisons.
      </p>

      <p>
        A central challenge is explaining that long-term
        warming, annual variability, and correlation answer
        different questions. Reading guidance, captions,
        and methodological notes explain these distinctions.
        Each interactive view has its own controls; the
        views are not synchronized.
      </p>
    </section>

    <section aria-labelledby="takeaway-heading">
      <h2 id="takeaway-heading">Main Takeaway</h2>

      <p class="takeaway">
        Shared long-term warming does not mean identical
        annual changes.
      </p>

      <p>
        The country panels reveal differences on shared
        scales. The correlation controls allow readers
        to investigate whether apparent similarity changes
        with the time window or measure. The timeline
        provides a complementary view of individual years.
      </p>

      <p>
        No single average, ranking, or correlation captures
        the entire record. Interpret each result in the
        context of its measure, period, and selected countries.
      </p>
    </section>

    <section aria-labelledby="demo-heading">
      <h2 id="demo-heading">Project Demo</h2>

      <p>
        Watch the demonstration of the country comparisons,
        correlation matrix, and interactive timeline.
      </p>

      <div class="video-wrapper">
        <iframe
          src="https://www.youtube-nocookie.com/embed/1YgZ_ShKHPA"
          title="Uneven Warming — Project Demonstration"
          loading="lazy"
          referrerpolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>

      <p>
        <a
          class="demo-link"
          href="https://youtu.be/1YgZ_ShKHPA"
          target="_blank"
          rel="noopener noreferrer"
        >
          Watch on YouTube →
        </a>
      </p>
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
        The visualizations describe temperature anomalies
        and statistical associations, not the causes of
        country differences.
      </p>

      <p>
        <a
          href="https://github.com/negar12101/portfolio/tree/main/FinalProject"
        >
          Project source code
        </a>
        ·
        <a href="https://youtu.be/1YgZ_ShKHPA">
          Video demonstration
        </a>
      </p>
    </footer>
  </main>
</body>
</html>