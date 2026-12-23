/*
 * Portfolio project source of truth.
 * Every entry is rendered in the searchable project collection; no tier or
 * result-count cutoff is applied. Keep claims and ownership tied to sources.
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "beyond-the-grid",
    flagship: true,
    title: "Beyond the Grid",
    context: "STAT 5600 · Statistical learning project",
    discipline: "Data science · Research",
    categories: ["data-statistics", "research-academic", "software-engineering"],
    contexts: ["coursework", "research"],
    summary: "A season-based study of how the starting grid, team-season context, drivers, circuits, and retirements relate to Formula 1 race results.",
    contribution: "The public repository under Aayushx9 contains the analysis, data audit, results, notebook, and interactive site; the README identifies it as a STAT 5600 project.",
    methods: ["Python", "pandas", "scikit-learn", "statsmodels", "Plotly", "Temporal cross-validation", "Mixed-effects models", "Permutation tests"],
    stats: [
      { value: "4,581", label: "driver starts · 2014–2024" },
      { value: "4.51 → 4.26", label: "RMSE · grid-only to machinery model" }
    ],
    images: [
      {
        src: "./assets/images/projects/beyond-grid-model-comparison.png",
        alt: "Horizontal model-comparison chart: adding team machinery lowers cross-validated RMSE from 4.51 to 4.26; 2025 is shown separately as a partly verified frozen-specification test.",
        caption: "Expanding-window cross-validation, 2017–2024. The 2025 final test is partly verified and not a never-seen test set."
      },
      {
        src: "./assets/images/projects/beyond-grid-grid-finish.png",
        alt: "Heatmap comparing Formula 1 starting grid position with finishing position, including average finish and the grid-equals-finish reference line.",
        caption: "Grid position is informative, but leaves substantial variation in race outcomes. Data: F1DB, CC BY 4.0."
      },
      {
        src: "./assets/images/projects/beyond-grid-driver-overperformance.png",
        alt: "Forest plot of driver positions gained relative to model expectations from 2017 to 2024, with bootstrap intervals and multiple-comparison adjustment.",
        caption: "Out-of-sample driver residuals, 2017–2024; intervals account for season resampling."
      },
      {
        src: "./assets/images/projects/beyond-grid-variance-components.png",
        alt: "Stacked variance bars separating team-season, driver, and race-to-race contributions for qualifying, finishing position, and positions gained.",
        caption: "Team-season includes more than the physical car; source project describes the mixed-effects model."
      },
      {
        src: "./assets/images/projects/beyond-grid-circuit-slopes.png",
        alt: "Circuit-specific grid-to-finish slopes with confidence intervals; street circuits are highlighted in red.",
        caption: "Circuit comparison from the row-verified 2014–2024 descriptive set."
      },
      {
        src: "./assets/images/projects/beyond-grid-teammate-qualifying.png",
        alt: "Driver forest plot of average qualifying edge over teammates with confidence intervals.",
        caption: "Career qualifying comparisons from the project; team and driver comparisons are described in the study."
      }
    ],
    links: [
      { label: "Interactive study", href: "https://aayushx9.github.io/BEYOND-THE-GRID/" },
      { label: "Source repository", href: "https://github.com/Aayushx9/BEYOND-THE-GRID" },
      { label: "Data audit", href: "https://github.com/Aayushx9/BEYOND-THE-GRID/blob/main/DATA_AUDIT.md" }
    ],
    sections: [
      { heading: "Question", body: "How much of a Formula 1 finishing position is explained by the grid, team-season context, driver history, circuit, and race disruption?" },
      { heading: "Approach", body: "The study analyzes 4,581 driver starts across 228 races from 2014–2024. It compares grid-only, qualifying, and machinery models with expanding-window seasonal validation, then examines driver/team variance, circuits, teammate comparisons, and retirements." },
      { heading: "Findings", body: "The grid-only model has cross-validated RMSE 4.51; adding team machinery and historical form lowers it to 4.26. Team-season accounts for 34% of race-finish variance and driver for 5%; team-season includes more than the physical car. Circuit-slope variation is not distinguishable from chance in the permutation test (p = 0.20). Each incident retirement is associated with 0.27 additional places of reshuffling; this is an association, not a causal estimate." },
      { heading: "Limitations", body: "Seasons 2014–2024 were row-verified against an independent source. The 2025 final test is partly verified and its results were seen in earlier project iterations; it is a frozen-specification evaluation, not a never-seen test. The data does not include safety cars, weather, tyre, or lap-time information." }
    ],
    sourceNote: "Attribution: F1DB (CC BY 4.0), release v2026.21.0. 2025 results are partly verified and excluded from descriptive analyses. The published project documents these caveats."
  },
  {
    id: "evaluation-layer",
    featured: true,
    flagship: true,
    title: "Benchmarking the Evaluation Layer",
    context: "Independent AI agent research prototype",
    discipline: "Applied AI · Agent evaluation",
    categories: ["ai-ml", "data-statistics", "software-engineering", "research-academic"],
    contexts: ["individual", "research"],
    summary: "A CSV-question agent produces an answer, evidence, and a JSON trace; a separate evaluator scores the trace across five quality dimensions.",
    contribution: "The public repository is authored under Aayushx9 and implements both the analysis-agent pipeline and a controlled evaluator benchmark. The resume separately lists a CU Boulder capstone with Honda 99P Labs; the repository README does not attribute this independent project to Honda.",
    methods: ["Python", "pandas", "OpenAI-compatible LLM interface", "Dynamic code generation", "AST validation", "Restricted execution", "pytest"],
    stats: [
      { value: "8", label: "constructed benchmark cases" },
      { value: "5", label: "evaluation dimensions" }
    ],
    visual: {
      label: "CONSTRUCTED BENCHMARK · 8 CASES",
      matrix: [
        { row: "Evaluator passes", expectedPass: "2", expectedFail: "4" },
        { row: "Evaluator fails", expectedPass: "0", expectedFail: "2" }
      ],
      footer: "CASE-LEVEL AGREEMENT · 4 / 8"
    },
    images: [{
      src: "./assets/images/projects/evaluation-layer-architecture.svg",
      alt: "Architecture diagram of the CSV question, analysis agent, validated execution, evidence trace, and evaluator stages.",
      caption: "Repository-derived architecture diagram; not a screenshot of a running application."
    }, {
      src: "./assets/images/projects/evaluation-layer-case-results.svg",
      alt: "Case-level benchmark matrix for eight constructed cases, showing expected and evaluator pass/fail counts.",
      caption: "Matrix generated from the committed deterministic benchmark report; four of eight case-level verdicts matched."
    }, {
      src: "./assets/images/projects/benchmarking-evaluation-layer/benchmarking-agent-interface.png",
      alt: "Screenshot of the repository's EVAL//LAB Data Analysis Agent static showcase, displaying the sample CSV workflow, a saved natural-language question, generated pandas code, and a notice that the browser does not run Python.",
      caption: "Authentic EVAL//LAB interface screenshot from the repository. The showcase displays saved examples; it is not a live Python run."
    }, {
      src: "./assets/images/projects/benchmarking-evaluation-layer/benchmarking-agent-answer-evidence.png",
      alt: "Rendered output from a fresh offline CLI run: gpt-4o-mini has mean accuracy 0.8367, followed by claude-3-haiku at 0.805 and llama-3-8b at 0.74; includes the question, evidence, and generated pandas code.",
      caption: "Clean rendering of actual run_agent.py output and its trace for the repository's 18-row sample CSV; the offline reasoner was used, without an LLM call."
    }, {
      src: "./assets/images/projects/benchmarking-evaluation-layer/benchmarking-agent-execution-trace.png",
      alt: "Readable excerpt from the actual saved JSON execution trace, showing the inspected 18-row schema, reasoning, top_1 plan, generated pandas, executed accuracy values, answer, evidence, no error, and llm_used false.",
      caption: "Selected fields rendered from the JSON trace written by DataAnalysisAgent.ask; values and code come from the fresh CLI run."
    }, {
      src: "./assets/images/projects/benchmarking-evaluation-layer/benchmarking-agent-evaluator-results.png",
      alt: "Deterministic evaluation of the fresh agent trace: numerical correctness, data grounding, method correctness, completeness, and hallucination-free scores are each 1.00; overall score 1.00, PASS, no issues.",
      caption: "Output from the repository evaluator on the actual generated trace. All five dimensions scored 1.00; no LLM judge was used."
    }, {
      src: "./assets/images/projects/benchmarking-evaluation-layer/benchmarking-agent-model-comparison.png",
      alt: "Actual second CLI run comparing sample-data means for accuracy, latency_ms, and cost_per_1k across claude-3-haiku, gpt-4o-mini, and llama-3-8b, with the generated group-by code.",
      caption: "Rendered from a second real offline agent run using the sample CSV and the compare_multi analysis path."
    }, {
      src: "./assets/images/projects/benchmarking-evaluation-layer/benchmarking-agent-benchmark-results.png",
      alt: "Fresh deterministic run of eight constructed evaluator benchmark cases: 97.5 percent accuracy across 40 dimension comparisons, four of eight case verdicts agree, and four expected failures are passed by the evaluator.",
      caption: "Current output from benchmark/runner.py, comparing expected labels with evaluator verdicts. The eight authored cases are a controlled benchmark, not a general reliability estimate."
    }],
    links: [
      { label: "Source repository", href: "https://github.com/Aayushx9/benchmarking-evaluation-layer" },
      { label: "Benchmark report", href: "https://github.com/Aayushx9/benchmarking-evaluation-layer/blob/main/benchmark/REPORT.md" }
    ],
    sections: [
      { heading: "System", body: "The agent inspects a CSV, plans an analysis using an optional OpenAI-compatible model or an offline reasoner, generates pandas code, validates the code with AST checks, executes it in a restricted namespace, and saves an evidence-bearing trace." },
      { heading: "Evaluator", body: "Trace scoring covers numerical correctness, data grounding, method correctness, completeness, and hallucination-free claims. Deterministic checks run offline; an optional LLM judge can supplement selected dimensions." },
      { heading: "Benchmark result", body: "The committed deterministic benchmark contains eight constructed cases with documented injected errors. It correctly classifies 39 of 40 dimension labels, but case-level pass/fail agreement is 4 of 8. The benchmark report explicitly says these small, self-authored cases do not establish general evaluator reliability." },
      { heading: "Ownership boundary", body: "This entry describes only the public Aayushx9/benchmarking-evaluation-layer repository. It does not claim ownership of any separate collaborator-maintained evaluator repository." }
    ],
    sourceNote: "The 39/40 label result and 4/8 verdict agreement are from a small constructed benchmark in deterministic mode; they are not a general reliability estimate."
  },
  {
    id: "logiq",
    flagship: true,
    title: "LogIQ: Cloud-Native Anomaly Intelligence",
    context: "Personal machine-learning and systems project",
    discipline: "Machine learning · Software systems",
    categories: ["ai-ml", "data-statistics", "software-engineering"],
    contexts: ["individual"],
    summary: "A three-service synthetic log simulator and anomaly-scoring pipeline built around a two-layer LSTM autoencoder, a composite score, FastAPI, and a Streamlit dashboard.",
    contribution: "The project repository and supplied resume identify this as a personal project. The portfolio does not claim production deployment; the README describes a Colab notebook, API, dashboard, and deployment manifests.",
    methods: ["PyTorch", "Two-layer LSTM autoencoder", "Synthetic log simulation", "FastAPI", "Streamlit", "Docker", "Kubernetes", "PCA"],
    stats: [
      { value: "0.7662", label: "ROC-AUC · detailed README result" },
      { value: "2,981", label: "scored windows" }
    ],
    visual: null,
    images: [
      {
        src: "./assets/images/projects/logiq-dashboard.png",
        alt: "LogIQ Streamlit dashboard overview showing score distribution, severity counts, and service-health navigation.",
        caption: "Dashboard screenshot from the project repository."
      },
      {
        src: "./assets/images/projects/logiq-anomaly-timeline.png",
        alt: "Streamlit dashboard anomaly timeline with scores grouped by service and severity thresholds.",
        caption: "Dashboard timeline screenshot; the capture displays the simulator's raw timestamp scale."
      },
      {
        src: "./assets/images/projects/logiq-pipeline.png",
        alt: "LogIQ pipeline diagram from synthetic log simulation through ingestion, LSTM autoencoder scoring, FastAPI, and Streamlit.",
        caption: "Architecture figure from the repository README."
      },
      {
        src: "./assets/images/projects/logiq-severity.png",
        alt: "LogIQ report figure showing score distributions and mean score components by severity tier.",
        caption: "Score components and severity distribution from the repository README."
      },
      {
        src: "./assets/images/projects/logiq-training-loss.png",
        alt: "Notebook training output showing the LSTM autoencoder mean-squared-error loss over 30 epochs.",
        caption: "Training-loss figure from the repository notebook; the source capture also contains an unrelated Transformers compatibility warning."
      }
    ],
    links: [{ label: "Source repository", href: "https://github.com/Aayushx9/LogIQ-anomaly-detection" }],
    sections: [
      { heading: "Pipeline", body: "The project generates logs for three service profiles, builds sliding windows, trains the autoencoder on normal sequences, and scores anomalous behavior. The composite LogIQ Score combines reconstruction error, sequence likelihood, temporal drift, and service-context deviation." },
      { heading: "Reported result", body: "The detailed repository README reports ROC-AUC 0.7662 on 2,981 windows. The supplied resume and the repository’s short description also state AUC greater than 0.90, but do not provide evaluation conditions that reconcile the figures. This site uses the detailed README result and does not combine the numbers." },
      { heading: "Implementation", body: "The README documents a two-layer LSTM autoencoder, FastAPI inference, Streamlit dashboard, synthetic log simulator, Docker, and Kubernetes manifests. The dashboard README describes an ngrok tunnel; no durable public demo URL is supplied." }
    ],
    sourceNote: "The detailed README's 0.7662 ROC-AUC is retained. A separate >0.90 claim appears in the resume and short repository description without a matching evaluation context."
  },
  {
    id: "will-it-chart",
    title: "Will It Chart? Hit-Song Prediction",
    context: "Personal machine-learning project",
    discipline: "Machine learning · Predictive analytics",
    categories: ["ai-ml", "data-statistics"],
    contexts: ["individual"],
    summary: "An XGBoost model and Gradio dashboard explore whether Spotify audio features can predict a thresholded popularity label, with SHAP explanations.",
    contribution: "The public repository and supplied resume identify this as a personal project.",
    methods: ["XGBoost", "SHAP", "Spotify track features", "Hugging Face dataset", "Gradio", "Plotly", "Cross-validation"],
    stats: [
      { value: "0.7345", label: "test ROC-AUC · 2,000 songs" },
      { value: "0.725 ± 0.004", label: "five-fold CV ROC-AUC" }
    ],
    images: [
      {
        src: "./assets/images/projects/will-it-chart-feature-explorer.png",
        alt: "Gradio Feature Explorer tab comparing tempo distributions for hit and non-hit tracks.",
        caption: "Actual Feature Explorer interface capture from the repository; the selected feature is tempo."
      },
      {
        src: "./assets/images/projects/will-it-chart-dashboard.png",
        alt: "Screenshot of the Will It Chart Gradio interface with song search, result table, and scoring controls.",
        caption: "Dashboard screenshot from the project repository."
      },
      {
        src: "./assets/images/projects/will-it-chart-evaluation.png",
        alt: "Repository figure showing the held-out classification report and ROC curve for the XGBoost model.",
        caption: "Held-out test evaluation: 2,000 songs, 1,000 per class."
      },
      {
        src: "./assets/images/projects/will-it-chart-confusion-matrix.png",
        alt: "Held-out confusion matrix for 2,000 balanced songs, showing predicted hit and non-hit labels.",
        caption: "Confusion matrix from the same 2,000-song held-out test set."
      },
      {
        src: "./assets/images/projects/will-it-chart-feature-importance.png",
        alt: "XGBoost feature-importance ranking for the hit-prediction model.",
        caption: "Feature importance figure from the repository; importance is not a causal effect."
      },
      {
        src: "./assets/images/projects/will-it-chart-feature-distributions.png",
        alt: "Audio-feature distributions comparing the selected hit and non-hit song samples.",
        caption: "Exploratory audio-feature distributions; the saved export has an overlapping annotation in its first panel."
      }
    ],
    links: [{ label: "Source repository", href: "https://github.com/Aayushx9/Will-It-Chart" }],
    sections: [
      { heading: "Data and labels", body: "The README describes loading 114,000 Spotify tracks from Hugging Face, then selecting a balanced 10,000-song modeling set: 5,000 above a popularity threshold and 5,000 below another threshold. The middle band is not included in that binary training set." },
      { heading: "Model and evaluation", body: "The XGBoost model reports test ROC-AUC 0.7345, accuracy 67.5%, and five-fold cross-validation ROC-AUC 0.725 ± 0.004. The held-out set contains 2,000 songs. The target is the project's thresholded popularity label; it is not a direct prediction of actual future chart placement." },
      { heading: "Interface", body: "The repository includes a Gradio dashboard with song search, a score view, feature exploration, and key-insight visualizations. A durable hosted demo URL was not listed in the repository metadata, so only the repository is linked." }
    ],
    sourceNote: "Numbers and data-selection details are from the repository README. The saved Feature Explorer capture is labeled accurately by its actual contents; the README-referenced SHAP-summary asset is blank and is not included."
  },
  {
    id: "ghosthunt",
    title: "GhostHunt: Fraudulent Job Posting Detection",
    context: "Personal machine-learning project",
    discipline: "Machine learning · NLP · Trust and safety",
    categories: ["ai-ml", "data-statistics", "software-engineering"],
    contexts: ["individual"],
    summary: "An EMSCAD posting classifier combines 20 behavioral/structural features with TF-IDF text; a separate behavioral-only model supplies interpretable SHAP explanations.",
    contribution: "The public repository and supplied resume identify this as a personal project.",
    methods: ["XGBoost", "TF-IDF", "EMSCAD", "SHAP", "Gradio", "Class-imbalance handling"],
    stats: [{ value: "0.9739", label: "ROC-AUC · behavioral-only model" }],
    images: [
      {
        src: "./assets/images/projects/ghosthunt-shap.png",
        alt: "SHAP waterfall-style feature contributions for the sample flagged posting.",
        caption: "Sample explanation visual from the repository."
      },
      {
        src: "./assets/images/projects/ghosthunt-score.png",
        alt: "Sample GhostHunt interface output showing one posting flagged with a Ghost Score of 99.",
        caption: "Example scored posting from the repository; this is a sample input, not a model-wide performance metric."
      },
      {
        src: "./assets/images/projects/ghosthunt-roc-curve.png",
        alt: "ROC curve for the GhostHunt behavioral-only model, labeled with the repository's reported AUC.",
        caption: "Behavioral-only model ROC figure, consistent with the README and saved notebook."
      },
      {
        src: "./assets/images/projects/ghosthunt-confusion-matrix.png",
        alt: "Confusion matrix for the behavioral-only GhostHunt model on 3,576 held-out listings.",
        caption: "README figure for the behavioral-only model; the full text-plus-feature result remains disputed."
      },
      {
        src: "./assets/images/projects/ghosthunt-feature-importance.png",
        alt: "Global feature-importance ranking for the behavioral-only GhostHunt model.",
        caption: "Behavioral-model feature importance figure from the project repository."
      }
    ],
    links: [{ label: "Source repository", href: "https://github.com/Aayushx9/GhostHunt-Jobs" }],
    sections: [
      { heading: "Data and features", body: "The repository notebook documents 17,880 EMSCAD postings, 866 fraudulent examples, 20 behavioral/structural features, and a 300-term TF-IDF representation for the full 320-column model." },
      { heading: "Model paths", body: "A second XGBoost model uses the 20 behavioral features for more readable SHAP explanations. Its saved notebook output reports ROC-AUC 0.9739 on an 80/20 stratified split. The README reports 0.974 for this behavioral-only model." },
      { heading: "Metric discrepancy", body: "The README reports ROC-AUC 0.984 for the full 320-feature model, while the saved notebook's full-model output reports ROC-AUC 0.7055 and 42% accuracy. The resume and earlier portfolio also give different accuracy figures. Because these full-model results do not reconcile, no full-model AUC or accuracy is presented here." },
      { heading: "Interface", body: "The repository describes a two-tab Gradio scorer that accepts pasted posting text or structured fields and returns a Ghost Score with a SHAP explanation. No durable hosted demo URL is supplied." }
    ],
    sourceNote: "Only the behavioral-only AUC is shown because the accessible README and notebook agree on it. Full-model accuracy and AUC are withheld pending a reproducible, versioned result."
  },
  {
    id: "bubblebreak",
    title: "BubbleBreak: Recommender Fairness Simulation",
    context: "Personal project · Recommender fairness simulation",
    discipline: "Machine learning · Recommender systems",
    categories: ["ai-ml", "research-academic"],
    contexts: ["individual"],
    summary: "A fairness-aware recommender simulation exploring how recommendation diversity and user engagement change over simulated time.",
    contribution: "The public Aayushx9/BubbleBreak repository includes a seeded synthetic recommendation environment, an engagement ranking policy, a diversity-aware MMR reranker, and saved simulation outputs.",
    methods: ["Python", "Synthetic simulation", "MMR reranking", "Exposure-aware ranking", "Feedback loops"],
    stats: [
      { value: "1.149 vs 0.843 bits", label: "mean user-topic entropy · diversity-aware vs engagement · final round" },
      { value: "0.315 vs 0.502", label: "exposure Gini · diversity-aware vs engagement · final round" }
    ],
    visual: { label: "RECOMMENDATION SYSTEM", steps: ["User signals", "Ranking", "Exposure", "Engagement"] },
    images: [{
      src: "./assets/images/projects/bubblebreak/bubblebreak-policy-comparison.png",
      alt: "Seeded 24-round BubbleBreak comparison of engagement ranking and diversity-aware reranking across system topic entropy, mean user topic entropy, item concentration, and the engagement proxy.",
      caption: "Actual deterministic simulation output · 120 synthetic users, 90 synthetic items, seed 42; this controlled simulation is not real-world causal evidence."
    }, {
      src: "./assets/images/projects/bubblebreak/bubblebreak-final-round-comparison.png",
      alt: "Final-round synthetic results: mean user-topic entropy 0.843 vs 1.149 bits, exposure Gini 0.502 vs 0.315, and engagement proxy 0.692 vs 0.633 for engagement ranking vs diversity-aware reranking.",
      caption: "Re-rendered from the repository's saved final-round simulation summary; metric values retain the source run's synthetic scope."
    }, {
      src: "./assets/images/projects/bubblebreak/bubblebreak-recommendation-network.png",
      alt: "Round-one synthetic recommendation network connecting 12 simulated readers to the top topics in their diversity-aware recommendation lists.",
      caption: "Actual seeded synthetic round-one example; the network is a simulation visualization, not real-user behavior."
    }, {
      src: "./assets/images/projects/bubblebreak-workflow.svg",
      alt: "Illustrative workflow from user preference signals through ranking and exposure to engagement; this diagram contains no measured results.",
      caption: "Illustrative system flow only; the simulation outputs are shown in the preceding figures."
    }],
    links: [{ label: "Source repository", href: "https://github.com/Aayushx9/BubbleBreak" }],
    sections: [
      { heading: "Reproducible simulation", body: "The repository runs 120 synthetic users, 90 synthetic items, six topics, and 24 rounds with seed 42. The diversity-aware maximal-marginal-relevance reranker combines relevance, topic novelty, and item rarity; simulated clicks feed back into preferences." },
      { heading: "Final-round comparison", body: "The saved final round reports mean user-topic entropy of 0.843 bits for engagement ranking and 1.149 for diversity-aware ranking; exposure Gini is 0.502 vs 0.315; the engagement proxy is 0.692 vs 0.633. These are outputs of the synthetic assumptions, not real-world causal estimates or a fairness guarantee." },
      { heading: "Limitations", body: "Topic vectors, preference drift, and click behavior are synthetic. Entropy measures topic spread, not viewpoint quality or user welfare; the engagement value is a proxy. The diversity-aware policy trades off some proxy engagement for broader topic exposure in this fixed-seed run." }
    ],
    sourceNote: "All reported values and charts are from the seed-42 synthetic simulation in the public repository; they do not establish real-world causal effects or fairness guarantees."
  },
  {
    id: "uxposed",
    title: "UXposed: Dark-Pattern Detection & Compliance Analytics",
    context: "Personal project · Python prototype",
    discipline: "Data analysis · Text analysis · Compliance analytics",
    categories: ["ai-ml", "data-statistics", "software-engineering"],
    contexts: ["individual"],
    summary: "A transparent rule-based scanner extracts interface copy and controls, flags potentially manipulative patterns, and returns severity cues with nearby evidence for human review.",
    contribution: "The public Aayushx9/UXPosed repository contains the Python rules, an offline checkout fixture, saved evidence findings, and a static sample-audit showcase.",
    methods: ["Python", "BeautifulSoup", "Rule-based text/attribute matching", "Evidence extraction", "Severity prioritization"],
    stats: [{ value: "6", label: "rule matches · one constructed offline fixture" }],
    visual: { label: "ANALYSIS WORKFLOW", steps: ["Collect", "Classify", "Assess severity", "Review"] },
    images: [{
      src: "./assets/images/projects/uxposed/uxposed-sample-audit.png",
      alt: "Screenshot of the repository's static UXPosed sample-audit page showing six findings, high and medium severity cues, and evidence excerpts from the bundled checkout fixture.",
      caption: "Captured from the repository showcase after running its local sample. It loads saved Python output from one deliberately constructed fixture; it does not crawl a live checkout."
    }, {
      src: "./assets/images/projects/uxposed/uxposed-dark-pattern-findings.png",
      alt: "Actual src.demo counts showing six rule categories matched once each in the single offline checkout fixture; two of the eight taxonomy rules had no match.",
      caption: "Repository-generated plot from sample_checkout.html; one constructed fixture, not a prevalence estimate. Severity and evidence excerpts appear in the sample-audit screenshot."
    }, {
      src: "./assets/images/projects/uxposed-workflow.svg",
      alt: "Illustrative dark-pattern review flow from collected interface copy through rule-based cues and a human severity review; no result data is plotted.",
      caption: "Illustrative workflow, not an application screenshot or study result."
    }],
    links: [{ label: "Source repository", href: "https://github.com/Aayushx9/UXPosed" }],
    sections: [
      { heading: "Rule-based sample audit", body: "The offline sample has five extracted controls and six rule matches: forced continuity, hidden opt-in, preselected consent, confirmshaming, urgency wording, and cancellation friction. The output includes nearby evidence text and high/medium review cues." },
      { heading: "Method and limits", body: "The prototype uses transparent phrase and HTML-attribute rules. Severity is a review priority, not a model probability, legal rating, or finding of intent. Rules can miss paraphrases and can flag legitimate text; the single deliberately constructed page is not a benchmark or real-company audit." }
    ],
    sourceNote: "The displayed findings are rule matches from the repository's one offline fixture. They are review cues only and do not establish manipulation, prevalence, intent, or legal compliance."
  },
  {
    id: "github-repository-popularity",
    title: "GitHub Repository Popularity: Multi-Dataset Statistical Analysis",
    context: "STAT 4010/5010 · Statistical research project",
    discipline: "Statistics · Data analysis",
    categories: ["data-statistics", "research-academic"],
    contexts: ["coursework", "research"],
    summary: "Regression and count-model analysis of repository stars across two independently structured datasets, with model diagnostics and cross-dataset comparison.",
    contribution: "The repository and supplied resume identify this as statistical research/coursework. The notebook and paper are available in the project repository.",
    methods: ["R 4.5.3", "Multiple linear regression", "Poisson GLM", "Negative Binomial GLM", "AIC/BIC", "ANOVA", "Kruskal-Wallis", "Residual diagnostics"],
    stats: [
      { value: "R² 0.612 / 0.758", label: "DS1 n=751 / DS2 n=28" },
      { value: "74,850.86 → 7,487.05", label: "Poisson to Negative Binomial AIC" }
    ],
    images: [{
      src: "./assets/images/projects/repository-popularity-cross-dataset.png",
      alt: "Cross-dataset regression coefficient estimates for log contributors and log forks, with 95 percent confidence intervals.",
      caption: "Figure 10 from the project repository; the second dataset contains 28 repositories."
    }, {
      src: "./assets/images/projects/repo-popularity-aic-bic.png",
      alt: "AIC and BIC across candidate repository popularity models, with lower values indicating a preferred fit-complexity tradeoff.",
      caption: "Model-selection criteria across candidate DS1 regression models; lower AIC/BIC values are preferred."
    }, {
      src: "./assets/images/projects/repo-popularity-negative-binomial-coefficients.png",
      alt: "Negative Binomial regression coefficient estimates for repository forks, issues, pull requests, and contributors with confidence intervals.",
      caption: "Negative Binomial GLM coefficients for DS1."
    }, {
      src: "./assets/images/projects/repo-popularity-residual-diagnostics.png",
      alt: "Four residual diagnostic plots for the DS1 multiple linear regression model.",
      caption: "DS1 model diagnostics from the repository paper."
    }],
    links: [
      { label: "Source repository", href: "https://github.com/Aayushx9/Github-Repo-Popularity" },
      { label: "Research paper", href: "https://github.com/Aayushx9/Github-Repo-Popularity/blob/main/Paper.pdf" },
      { label: "Analysis notebook", href: "https://github.com/Aayushx9/Github-Repo-Popularity/blob/main/GitHub%20Repository%20Popularity%20-%20Multi-Dataset%20Statistical%20Analysis.ipynb" }
    ],
    sections: [
      { heading: "Question", body: "Which repository-level measures are associated with star count, and do their relationships persist across two differently structured datasets?" },
      { heading: "Methods and findings", body: "The README reports a DS1 multiple-linear-regression R² of 0.6116 on 751 cleaned observations and DS2 R² of 0.7582 on 28 repositories. Fork count is the strongest predictor in the full DS1 model. A Negative Binomial GLM reduces AIC from 74,850.86 for Poisson to 7,487.05; the Poisson dispersion ratio is 97.15." },
      { heading: "Limitations", body: "DS2 is small (n=28), the datasets are cross-sectional, and the README identifies likely selection bias and survivorship bias in issue-resolution measurements. Cross-dataset estimates should be interpreted with those limits in view." }
    ],
    sourceNote: "Metrics and limitations are from the repository README, paper, and notebook references."
  },
  {
    id: "nfl-data-mining",
    title: "NFL Data Mining & Game Analytics",
    context: "Collaborative data-mining project · Group 09",
    discipline: "Data analysis · Sports analytics",
    categories: ["data-statistics", "team-coursework"],
    contexts: ["team", "coursework"],
    summary: "A group project exploring NFL game outcomes, play-by-play data, team performance, weather, and game-level predictors through EDA and classification-style modeling.",
    contribution: "The repository is maintained under another contributor's account. Its README documents group scope but does not establish Aayush's individual contribution; the supplied resume lists NFL data mining and game-outcome classification.",
    methods: ["ETL", "Exploratory data analysis", "Feature engineering", "Logistic-style win-probability model", "Python", "Jupyter"],
    stats: [],
    visual: { label: "GAME-LEVEL ANALYSIS", steps: ["Play-by-play", "Features", "Conditions", "Outcome"] },
    images: [
      {
        src: "./assets/images/projects/nfl-yardage-vs-winning.png",
        alt: "Distribution of home-minus-away total yards for wins and losses from the team's NFL game analysis.",
        caption: "Group-project figure showing yardage differential by win outcome."
      },
      {
        src: "./assets/images/projects/nfl-correlation-with-winning.png",
        alt: "Group 09 dot plot comparing absolute correlations of game predictors with winning, including home wins, points, yards, turnovers, and possession time.",
        caption: "Correlation plot from the linked team repository; reused with team-project attribution."
      }
    ],
    links: [{ label: "Team repository", href: "https://github.com/albo8953/nfl-data-mining-project" }],
    sections: [
      { heading: "Scope", body: "The repository README describes questions about turnovers, yards, possession, weather, roof type, scoring by quarter, and win outcomes. It contains game data, analysis notebooks, and visualizations." },
      { heading: "Contribution boundary", body: "The accessible README does not list individual team contributions. The portfolio therefore identifies this as collaborative work and does not claim sole authorship or assign specific implementation tasks." },
      { heading: "Status", body: "The README lists an interactive Plotly/Streamlit dashboard as a future extension; no live dashboard URL is supplied." }
    ],
    sourceNote: "External team repository; individual contribution remains unspecified in the available README and resume. The public repository does not declare an image-specific reuse license; confirm permission before publishing these copied figures."
  },
  {
    id: "micro-adaptive-study",
    title: "Micro: Adaptive AI Study Platform",
    context: "HackCU 12 / MLH · Team project",
    discipline: "AI systems · Bayesian modeling",
    categories: ["ai-ml", "software-engineering", "team-coursework"],
    contexts: ["team", "coursework"],
    summary: "An adaptive study platform with a Bayesian mastery-modeling concept, posterior inference, credible intervals, and Canvas-aware navigation.",
    contribution: "The supplied resume identifies Aayush as Data Scientist & ML Engineer on HackCU 12. A resume-referenced team repository is currently unavailable, so the underlying implementation and division of work could not be checked.",
    methods: ["Bayesian inference", "Beta-Bernoulli model", "Posterior inference", "Credible intervals", "Canvas API"],
    stats: [],
    visual: { label: "ADAPTIVE STUDY LOOP", steps: ["Learner evidence", "Mastery estimate", "Uncertainty", "Next study step"] },
    images: [{
      src: "./assets/images/projects/micro-adaptive-loop.svg",
      alt: "Illustrative adaptive-study loop from learner evidence through a Bayesian mastery estimate and uncertainty to a next study step.",
      caption: "Illustrative workflow based on the resume summary; not a captured application screen."
    }],
    links: [],
    sections: [
      { heading: "Project scope", body: "The resume describes confidence- and speed-weighted evidence accumulation, full posterior inference, credible intervals, and Canvas API integration." },
      { heading: "Source status", body: "The repository URL on the previous portfolio currently returns 404. The resume supports the project name, HackCU context, role, and high-level method; no performance result is presented without the implementation artifacts." }
    ],
    sourceNote: "Team project; the source URL is unavailable and no replacement repository or demo could be verified."
  },
  {
    id: "drawquery",
    title: "DrawQuery: Sketch-to-SQL",
    context: "Python prototype · Public source repository",
    discipline: "Computer vision · Data systems",
    categories: ["ai-ml", "software-engineering"],
    contexts: [],
    summary: "An OpenCV-assisted ER-sketch prototype that proposes entity boxes and connectors, parses reviewed schema text, generates SQLite DDL, and validates the statements.",
    contribution: "The public Aayushx9/DrawQuery repository includes the Python conversion pipeline, a bundled sample sketch and explicit transcript, generated SQL, and SQLite validation output.",
    methods: ["OpenCV contours", "Hough line proposals", "ER schema parsing", "SQL DDL", "SQLite validation", "Optional Tesseract OCR"],
    stats: [],
    visual: null,
    images: [{
      src: "./assets/images/projects/drawquery/drawquery-sketch-detection.png",
      alt: "Actual DrawQuery sample ER diagram showing customers and orders, alongside two OpenCV entity-box candidates and one connector candidate.",
      caption: "Generated by python -m src.demo from the bundled sample sketch; boxes and connector are geometric candidates, while schema text is supplied explicitly."
    }, {
      src: "./assets/images/projects/drawquery/drawquery-sqlite-output.png",
      alt: "Screenshot of the repository's DrawQuery sample-conversion page showing the input sketch, two detected boxes, structured customers/orders schema, generated CREATE TABLE statements, and SQLite validation success.",
      caption: "Capture of the repository showcase after running its bundled sample. The relationship text is explicitly transcribed; the page does not claim OCR produced the schema."
    }, {
      src: "./assets/images/projects/drawquery.webp",
      alt: "Concept illustration of a hand-drawn database sketch being translated into a SQL CREATE TABLE statement.",
      caption: "Concept illustration supplied with the portfolio; not a screenshot of the application."
    }],
    links: [{ label: "Source repository", href: "https://github.com/Aayushx9/DrawQuery" }],
    sections: [
      { heading: "Bundled sample", body: "The reproducible demo detects two rectangular entity-box candidates and one connector candidate. The reviewed transcript defines customers and orders plus the orders-to-customers customer_id relationship; generated DDL contains a foreign key and SQLite accepts all statements." },
      { heading: "Method and limits", body: "OpenCV threshold/contour and Hough-line detections are geometry proposals. Text is supplied explicitly in this sample; Tesseract is optional. SQLite validation checks syntax and constraint compatibility, not whether the schema matches a user's intent. This implementation does not use a Vision Transformer or support the prior unverified sub-three-second inference claim." }
    ],
    sourceNote: "The source demo uses a bundled sample and explicit schema transcript. OpenCV candidates are not semantic recognition, and SQLite acceptance is not proof of diagram intent."
  },
  {
    id: "scenescript",
    title: "SceneScript: Multimodal Video Understanding",
    context: "Individual repository project",
    discipline: "Multimodal AI · Software engineering",
    categories: ["ai-ml", "software-engineering"],
    contexts: ["individual"],
    summary: "A video pipeline samples frames, uses CLIP for zero-shot scene understanding, detects scene cuts from embedding similarity, and generates timestamped summaries with FLAN-T5.",
    contribution: "The public repository README credits Aayush as author and documents the notebook, visualizations, and Gradio interface.",
    methods: ["CLIP ViT-B/32", "75-label zero-shot vocabulary", "Cosine-similarity scene cuts", "FLAN-T5-Large", "OpenCV", "Gradio", "PCA"],
    stats: [{ value: "0.8 s", label: "CLIP pass · 13 sampled frames from one 30 s test clip" }],
    images: [
      {
        src: "./assets/images/projects/scenescript-confidence-timeline.png",
        alt: "CLIP top-label confidence over a single 30-second test clip, with sampled time points and average confidence labeled.",
        caption: "One sample clip's confidence timeline; not a corpus-wide quality metric."
      },
      {
        src: "./assets/images/projects/scenescript-pipeline.png",
        alt: "SceneScript pipeline diagram from video file through frame extraction, CLIP classification, scene-cut detection, FLAN-T5 summary, and Gradio dashboard.",
        caption: "Pipeline diagram from the project repository."
      },
      {
        src: "./assets/images/projects/scenescript-scene-segments.png",
        alt: "Scene segmentation timeline for one 30-second test clip, showing a single detected scene segment and its CLIP labels.",
        caption: "Scene segmentation output for the same sample clip."
      },
      {
        src: "./assets/images/projects/scenescript-label-frequency.png",
        alt: "Most frequently detected CLIP labels across sampled frames from the SceneScript test clip.",
        caption: "Top labels from one sample clip, not a general video benchmark."
      },
      {
        src: "./assets/images/projects/scenescript-pca-embeddings.png",
        alt: "PCA projection of CLIP frame embeddings from a sample video, colored by detected scene.",
        caption: "PCA view of embeddings from the repository's sample clip."
      }
    ],
    links: [{ label: "Source repository", href: "https://github.com/Aayushx9/SceneScript-AI" }],
    sections: [
      { heading: "Method", body: "The README documents CLIP ViT-B/32 zero-shot classification over 75 labels, scene-cut detection from frame-embedding cosine similarity, and FLAN-T5-Large-generated segment descriptions. A Gradio interface presents a confidence timeline, scene map, label frequency, and PCA view." },
      { heading: "Sample run", body: "For one 30-second test clip, the README reports CLIP inference of 0.8 seconds for 13 sampled frames and an end-to-end analysis time around 20 seconds on a Colab T4. These are single-run timings, not a general latency benchmark." }
    ],
    sourceNote: "Model names, sample-run details, and visuals are from the public repository README and notebook. No permanent hosted demo URL is listed."
  },
  {
    id: "crispai",
    title: "CrispAI: Speech Enhancement",
    context: "Applied audio project · Public source repository",
    discipline: "Applied AI · Audio",
    categories: ["ai-ml", "software-engineering"],
    contexts: [],
    summary: "A speech-enhancement prototype with a classic STFT spectral-gate baseline and a compact PyTorch spectrogram-mask network evaluated on a small paired LibriSpeech fixture.",
    contribution: "The public Aayushx9/CrispAI repository contains the audio pipeline, attributed speech sample, generated noisy/enhanced outputs, a MaskNet checkpoint, and a small CPU validation run.",
    methods: ["STFT spectral gate", "PyTorch MaskNet", "Paired WAV training", "SI-SDR", "LibriSpeech · CC BY 4.0"],
    stats: [
      { value: "7.67 → 13.16 dB", label: "SI-SDR · spectral gate · one 6.2 s fixture" },
      { value: "12.45 → 12.58 dB", label: "mean validation SI-SDR · MaskNet · five clips" }
    ],
    visual: { label: "AUDIO SYSTEM", steps: ["Noisy speech", "Enhancement model", "Output"] },
    images: [{
      src: "./assets/images/projects/crispai/crispai-speech-spectrogram-comparison.png",
      alt: "Re-rendered spectrograms of one attributed 6.205-second LibriSpeech excerpt with seeded stationary noise and the actual classic STFT spectral-gate output.",
      caption: "Re-rendered from the repository's actual noisy and enhanced WAV files; SI-SDR changes 7.67 to 13.16 dB on this fixture. SI-SDR is not a perceptual score; PESQ/STOI were not run."
    }, {
      src: "./assets/images/projects/crispai/crispai-speech-waveform-comparison.png",
      alt: "Clean LibriSpeech reference, same excerpt mixed with seeded Gaussian noise, and actual STFT spectral-gate output plotted over 6.205 seconds.",
      caption: "Waveforms from the repository's reproducible speech demo; the classic spectral gate is a signal-processing baseline, not a trained neural output."
    }, {
      src: "./assets/images/projects/crispai/crispai-masknet-validation.png",
      alt: "Held-out LibriSpeech clean/noisy/MaskNet sample: waveform and spectrograms generated by rerunning the included checkpoint; repository mean validation SI-SDR is 12.45 to 12.58 dB across five clips.",
      caption: "Checkpoint inference was rerun on the bundled held-out sample and matched the saved enhanced WAV within 0.000031 maximum amplitude difference. The five-clip validation gain is small and not a perceptual result."
    }, {
      src: "./assets/images/projects/crispai-audio-flow.svg",
      alt: "Illustrative paths from noisy audio through a classic STFT gate or paired-data MaskNet to enhanced audio; the diagram itself shows no measurement.",
      caption: "Illustrative workflow only; actual waveform and spectrogram outputs are shown above."
    }],
    links: [{ label: "Source repository", href: "https://github.com/Aayushx9/CrispAI" }],
    sections: [
      { heading: "Reproducible speech baseline", body: "The demo uses a 6.205-second mono LibriSpeech / OpenSLR SLR12 recording (CC BY 4.0) with seeded additive stationary Gaussian noise, then applies the classic STFT spectral gate. SI-SDR changes from 7.670 to 13.158 dB (+5.488 dB) against the known clean reference on this one mixture." },
      { heading: "Small MaskNet validation", body: "The separate compact 2D convolutional magnitude-mask path used 24 paired utterances from one speaker: 19 train and five validation, two CPU epochs. Mean validation SI-SDR changed from 12.447 to 12.584 dB. The included checkpoint was rerun on its held-out sample; this small result is not a DNS benchmark or evidence of broad speech generalization." },
      { heading: "Measurement limits", body: "SI-SDR is a signal metric, not a perceptual listening score. PESQ/STOI were not run. Noise reduction can distort speech, and a scalar improvement does not establish intelligibility or listener preference." }
    ],
    sourceNote: "The repository implements a spectral-gate baseline and a small paired-data MaskNet; the earlier resume wording about a real-time transformer and PESQ was not substantiated by the repository artifacts. LibriSpeech attribution: OpenSLR SLR12, CC BY 4.0."
  },
  {
    id: "csci-5612-exoplanets",
    flagship: true,
    title: "Exoplanet Discovery & Habitability",
    context: "CSCI 5612 · Machine Learning course project",
    discipline: "Machine learning · Scientific data",
    categories: ["ai-ml", "data-statistics", "research-academic"],
    contexts: ["coursework", "research"],
    summary: "A multi-stage exoplanet data-science project, including NASA catalog exploration and a carefully qualified test of recovering a Planetary Habitability Laboratory catalog label.",
    contribution: "Course project at the University of Colorado Boulder. The public repository and live site contain the analysis, notebooks, data notes, and accessible project pages.",
    methods: ["NASA Exoplanet Archive", "EDA", "Clustering", "PCA", "Naive Bayes", "Decision Tree", "Logistic Regression", "AdaBoost", "Gradient Boosting", "XGBoost"],
    stats: [
      { value: "5,565", label: "NASA–PHL assessed matches" },
      { value: "15", label: "PHL-listed planets in held-out test" }
    ],
    images: [{
      src: "./assets/images/projects/csci-exoplanet-kmeans-pca.png",
      alt: "Five K-means clusters projected into the first two principal-component dimensions.",
      caption: "Exploratory K-means grouping in PCA space; clusters are not habitability labels."
    }, {
      src: "./assets/images/projects/csci-exoplanet-mass-vs-radius.png",
      alt: "Scatter plot of exoplanet mass versus radius on logarithmic axes.",
      caption: "NASA catalog mass-radius relationship from the EDA module."
    }, {
      src: "./assets/images/projects/csci-exoplanet-pca-scores.png",
      alt: "NASA exoplanet observations projected onto the first two principal components.",
      caption: "PCA score projection from the project site."
    }, {
      src: "./assets/images/projects/csci-exoplanet-pca-scree.png",
      alt: "PCA scree plot showing the individual and cumulative proportion of variance explained by principal components.",
      caption: "PCA variance summary from the exploratory module."
    }, {
      src: "./assets/images/projects/csci-exoplanet-mass-distribution.png",
      alt: "Distribution of exoplanet mass from the NASA-based catalog analysis, displayed on a logarithmic Earth-mass axis.",
      caption: "NASA Exoplanet Archive-derived exploratory analysis."
    }, {
      src: "./assets/images/projects/csci-exoplanet-six-model-confusion-matrices.png",
      alt: "Six confusion matrices on the same held-out Planetary Habitability Laboratory screening-label test set.",
      caption: "Final six-model comparison. The held-out set contains only 15 catalog-listed examples."
    }, {
      src: "./assets/images/projects/csci-exoplanet-xgboost-feature-importance.png",
      alt: "Split-based feature importance for the final XGBoost catalog-label model.",
      caption: "Final XGBoost feature-importance output; importance is not a causal effect."
    }, {
      src: "./assets/images/projects/csci-exoplanet-xgboost-validation-curves.png",
      alt: "XGBoost validation log-loss and validation accuracy over boosting rounds, with the selected stopping round marked.",
      caption: "Validation-only tuning curves. The held-out test remains a separate evaluation."
    }, {
      src: "./assets/images/projects/csci-exoplanet-gradient-boosting-feature-importance.png",
      alt: "Split-based feature importance for the final Gradient Boosting model.",
      caption: "Gradient Boosting feature-importance output from the final experiment."
    }, {
      src: "./assets/images/projects/csci-exoplanet-regression-predictions.png",
      alt: "Earlier linear-regression predicted-versus-actual plot for log exoplanet mass.",
      caption: "Earlier regression module using direct physical features; not comparable to the final catalog-label experiment."
    }, {
      src: "./assets/images/projects/csci-exoplanet-adaboost-feature-importance.png",
      alt: "AdaBoost feature-importance ranking from an earlier exoplanet modeling module.",
      caption: "Earlier AdaBoost module using direct physical predictors; separate from the final restricted-feature experiment."
    }],
    links: [
      { label: "Project website", href: "https://aayushx9.github.io/CSCI-5612-ML-Exoplanet-Habitability/" },
      { label: "Source repository", href: "https://github.com/Aayushx9/CSCI-5612-ML-Exoplanet-Habitability" }
    ],
    sections: [
      { heading: "Data and scope", body: "The README describes a local NASA pscomppars snapshot of 6,366 confirmed planets and 5,565 name-matched assessments in the Planetary Habitability Laboratory catalog. The EDA, clustering, and regression sections describe measured catalog properties." },
      { heading: "Classification question", body: "The final six-model experiment asks whether less-direct discovery and host-star context can recover the PHL catalog's existing screening label. It does not predict whether a planet has life or is physically habitable. The PHL label is a screening category, not ground truth about surface conditions." },
      { heading: "Evaluation and limits", body: "The host-grouped held-out test contains 1,132 planets but only 15 PHL-listed examples. XGBoost reports 96.5% overall accuracy and 13.3% recall on the listed class; the high accuracy is not a sufficient success measure under this imbalance. The README says model scores differ from earlier course experiments and are not directly comparable." },
      { heading: "Attribution", body: "NASA Exoplanet Archive data is acknowledged in the project. The PHL Habitable Worlds Catalog is licensed CC BY-NC-SA 3.0; the project's own data README records those terms and attribution." }
    ],
    sourceNote: "The project is a catalog-label recovery study, not a physical habitability or life detector. PHL-derived materials retain their stated attribution and license conditions."
  },
  {
    id: "nasa-exoplanet-analysis",
    title: "NASA Exoplanet Analysis",
    context: "Additional project · Supplied resume",
    discipline: "Data analysis · Scientific data",
    categories: ["data-statistics", "research-academic"],
    contexts: ["research"],
    summary: "A resume-listed exoplanet analysis project involving exploratory data analysis and bootstrap hypothesis testing.",
    contribution: "The supplied resume lists this separately from the CSCI 5612 course project. No repository, report, or additional local source material was available to verify whether it overlaps with the broader space-data EDA entry.",
    methods: ["Exploratory data analysis", "Bootstrap hypothesis testing", "NASA exoplanet data"],
    stats: [],
    visual: { label: "EXOPLANET DATA", steps: ["NASA catalog", "Explore", "Resample", "Assess"] },
    images: [{
      src: "./assets/images/projects/nasa-exoplanet-eda.svg",
      alt: "Illustrative NASA exoplanet analysis sequence from catalog exploration through bootstrap resampling to hypothesis testing.",
      caption: "Illustrative workflow from the resume summary; not a project result figure."
    }],
    links: [],
    sections: [
      { heading: "Evidence note", body: "This entry preserves the distinct project name and method summary in the resume. It is kept separate from CSCI 5612 because that resume lists them separately; a source repository or report is needed to establish any overlap with the Exoplanets/NEO/Dark Matter EDA entry." }
    ],
    sourceNote: "Resume-supported project entry; no public link or underlying report was found."
  },
  {
    id: "space-data-eda",
    title: "Exoplanets, Near-Earth Objects & Dark Matter EDA",
    context: "Scientific data analysis · Previous portfolio entry",
    discipline: "Data analysis · Scientific computing",
    categories: ["data-statistics", "research-academic"],
    contexts: ["research"],
    summary: "An exploratory analysis spanning exoplanet, near-Earth-object, and dark-matter datasets.",
    contribution: "The previous portfolio attributes this repository to Aayushx9. The repository URL currently returns 404, so the dataset choices, code, findings, and contribution could not be independently checked.",
    methods: ["Exploratory data analysis", "Scientific datasets"],
    stats: [],
    visual: { label: "SPACE-SCIENCE DATA", steps: ["Exoplanets", "NEOs", "Dark matter"] },
    images: [{
      src: "./assets/images/projects/space-data-eda.svg",
      alt: "Illustrative scope of the previous portfolio's space-data EDA entry: exoplanets, near-Earth objects, and dark matter.",
      caption: "Illustrative scope only; the source repository was unavailable and no results are shown."
    }],
    links: [],
    sections: [
      { heading: "Source status", body: "The project is retained as an identifiable entry from the existing portfolio. Its previous repository reference returned 404 during review and no replacement URL was found. No numerical findings are repeated without access to the source." },
      { heading: "Relationship to NASA Exoplanet Analysis", body: "The resume separately lists NASA Exoplanet Analysis with bootstrap hypothesis testing. The available evidence does not establish whether that work is the same project or a separate one, so both entries remain identifiable and this relationship is flagged for review." }
    ],
    sourceNote: "Existing portfolio entry retained; repository link is unavailable and project scope is based on the prior site description."
  },
  {
    id: "clinsightai",
    title: "ClinsightAI",
    context: "Additional project · Supplied resume",
    discipline: "Applied AI · Healthcare analytics",
    categories: ["ai-ml", "data-statistics"],
    contexts: [],
    summary: "A healthcare decision-intelligence project described in the resume as using PCA-based clustering.",
    contribution: "The resume establishes the project name and high-level method, but does not identify a repository, dataset, role, or evaluation. No additional project artifacts were available in the portfolio folder or public profile list.",
    methods: ["PCA", "Clustering", "Healthcare analytics"],
    stats: [],
    visual: { label: "DECISION INTELLIGENCE", steps: ["Clinical data", "PCA", "Clusters", "Decision support"] },
    images: [{
      src: "./assets/images/projects/clinsightai-pca-workflow.svg",
      alt: "Illustrative healthcare analytics workflow using PCA and clustering for decision support; no clinical data or outcomes are shown.",
      caption: "Illustrative workflow from the resume summary; no clinical result or application screen is shown."
    }],
    links: [],
    sections: [
      { heading: "Evidence note", body: "The entry uses only the resume-supported scope. No dataset, performance result, clinical claim, or product link is added without supporting material." }
    ],
    sourceNote: "Resume-listed project; repository, methods detail, and evaluation evidence are not currently available."
  },
  {
    id: "campus-event-scheduling",
    title: "Campus Event Scheduling: Data Structures & Algorithms",
    context: "Collaborative coursework project",
    discipline: "Software engineering · Algorithms",
    categories: ["software-engineering", "team-coursework"],
    contexts: ["team", "coursework"],
    summary: "A team event-scheduling system. The repository README credits Aayush with dynamic ArrayList and singly linked-list storage, a random event generator, and Part A tests.",
    contribution: "Verified repository contribution: implemented the ArrayList and singly linked-list event storage systems, insert/delete/search/list-all operations, the random event generator, and Part A unit tests.",
    methods: ["Python", "Dynamic ArrayList", "Singly linked list", "Event generation", "Unit tests"],
    stats: [],
    visual: { label: "AAYUSH · PART A", steps: ["Event model", "ArrayList", "Linked list", "Random generator"] },
    images: [{
      src: "./assets/images/projects/campus-event-structures.svg",
      alt: "Illustrative view of Aayush's team contribution: event records, ArrayList and linked-list storage, and random event generation.",
      caption: "Illustrative diagram based on the repository's Team Contributions section; not an application screenshot."
    }],
    links: [{ label: "Team repository", href: "https://github.com/AntoniCzolgowski/DSA_1" }],
    sections: [
      { heading: "My contribution", body: "The repository README names Aayush Bharadwaj under Part A: event storage structures and random event generation. It lists dynamic ArrayList and singly linked-list implementations, insert/delete/search_by_id/list_all operations, the random event generator, and Part A tests." },
      { heading: "Team boundary", body: "Other contributors handled sorting, search/conflict detection, project integration, complexity analysis, and demo preparation. The previous portfolio's Dijkstra, heap, and balanced-tree claims are not supported by the repository README and are not repeated." }
    ],
    sourceNote: "Collaborative repository maintained by Antoni Czolgowski; contribution wording follows its Team Contributions section."
  },
  {
    id: "cmb-dipole-firas",
    title: "CMB Dipole Anisotropy & FIRAS Analysis",
    context: "Integrated MSc Physics thesis · BIT Mesra",
    discipline: "Research · Scientific computing",
    categories: ["data-statistics", "research-academic"],
    contexts: ["thesis", "research"],
    summary: "Thesis work on blackbody-radiation inversion using COBE/FIRAS data, numerical methods, and statistical modeling to study the CMB dipole.",
    contribution: "The supplied resume identifies this as MSc thesis research. The thesis document and computational artifacts are not present in the portfolio folder or accessible public repository list.",
    methods: ["COBE/FIRAS data", "Blackbody radiation inversion", "Numerical methods", "Statistical modeling"],
    stats: [{ value: "408.5 km/s", label: "derived observer velocity" }],
    visual: { label: "THESIS ANALYSIS", steps: ["COBE / FIRAS", "Spectrum", "Inversion", "Dipole estimate"] },
    images: [{
      src: "./assets/images/projects/cmb-firas-analysis.svg",
      alt: "Illustrative thesis workflow from COBE/FIRAS data through blackbody-radiation inversion to CMB dipole analysis.",
      caption: "Illustrative methodology overview; thesis figures were not available in the portfolio folder."
    }],
    links: [],
    sections: [
      { heading: "Evidence note", body: "The resume describes blackbody-radiation inversion and statistical modeling and reports an observer-velocity estimate. The thesis/report was not available to verify the derivation or uncertainty; the velocity shown is as reported in the resume." }
    ],
    sourceNote: "Thesis scope is supported by the supplied resume; the underlying thesis and results files were not available."
  }
];
