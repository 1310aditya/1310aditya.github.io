/*
 * ORAG Open Problems tracker: all page content lives here.
 *
 * To add a result:
 *   1. Add the paper to `solutions` (id, title, authors, venue, url, problems).
 *   2. Add rows to the matching `leaderboards[problemId].entries`, with
 *      `solution` set to the paper id (or null for a baseline).
 *   3. Bump `updated`.
 * To add a dataset: append to `datasets` and list the problem ids it helps.
 */
window.ORAG = {
  updated: "2026-12-16",

  source: {
    title: "Retrieval-Augmented Generation Must Move Beyond Factual Grounding to Represent Diverse Opinions",
    authors: "Aditya Agrawal, Alwarappan Nakkiran, Alex Karlsson, Aman Singh Thakur, Harsha Aduri",
    venue: "INLG 2026",
    url: "https://aclanthology.org/2026.inlg-long.17/",
    arxiv: "https://arxiv.org/abs/2604.12138"
  },

  // status: "open" (no submissions), "active" (at least one solution)
  problems: [
    {
      id: "P1",
      slug: "benchmarks",
      title: "Opinion-aware benchmarks",
      summary: "Public RAG evaluation sets built from naturally occurring subjective content.",
      detail: "Existing RAG benchmarks reward a single correct answer. Of 36 benchmarks surveyed in the position paper, only OpinioRAG targets opinion synthesis, and PIR and BERDS measure perspective retrieval without measuring distributional fidelity. The missing piece is a benchmark whose documents are annotated for stance, sentiment, author demographics, and perspective diversity, with a population opinion target per query.",
      measure: "A released benchmark with per-query or per-entity population opinion targets, multiple domains, and documented annotation agreement.",
      datasets: ["opiniobank", "yelp", "opinrank", "amazon2023", "berds", "pir"]
    },
    {
      id: "P2",
      slug: "embeddings",
      title: "Learned opinion embeddings",
      summary: "Representations that encode what a document says and how its author feels about it.",
      detail: "Current ORAG systems attach opinion metadata with a separate LLM extraction pass at indexing time. A learned embedding that jointly encodes semantic content and subjective attributes (stance, sentiment intensity, perspective) would remove that pass and let a single index serve both relevance and opinion-aware retrieval.",
      measure: "Distributional error of retrieval using the embedding alone, compared with LLM-extracted metadata, at equal or lower indexing cost.",
      datasets: ["opiniobank", "yelp", "opinrank", "amazon2023"]
    },
    {
      id: "P3",
      slug: "distributional-optimization",
      title: "Direct distributional optimization",
      summary: "Retrieval that minimizes distance to the population opinion distribution while it searches.",
      detail: "The coverage term of the ORAG objective is the Wasserstein distance between the population opinion distribution and the distribution of the retrieved set. Similarity-ranked top-k never optimizes it. Candidate approaches named in the paper include query expansion, stance-diverse re-ranking, and submodular optimization.",
      measure: "Wasserstein-1 distance between the retrieved set's sentiment-intensity distribution and the per-entity population target (lower is better), reported with entity match rate and latency.",
      datasets: ["yelp", "opinrank", "opiniobank", "amazon2023", "sellerforums"]
    },
    {
      id: "P4",
      slug: "multi-objective",
      title: "Multi-objective retrieval",
      summary: "Jointly optimizing coverage, fidelity, and fairness.",
      detail: "The position paper observes a diversity-fairness trade-off: entity-relevant coverage improved while overall demographic coverage fell. A retriever that optimizes sentiment coverage alone can still under-represent groups of authors. This problem asks for retrieval strategies that trade off all three terms of the objective explicitly.",
      measure: "Coverage W1, demographic coverage, and the worst-group gap (max over groups of the per-group distance), reported together as a Pareto front.",
      datasets: ["opinionqa", "pir", "berds", "amazon2023"]
    },
    {
      id: "P5",
      slug: "temporal",
      title: "Temporal opinion dynamics",
      summary: "Handling opinion distributions that move over time.",
      detail: "The current framework assumes a stationary population distribution. Real opinions shift after product changes, policy changes, or news events. Open questions are how to separate a short reactive spike from a lasting shift, and how to detect when cached opinion metadata or targets have gone stale.",
      measure: "Distributional error against time-sliced targets, plus detection delay and false-alarm rate for genuine distribution shifts.",
      datasets: ["amazon2023", "yelp"]
    },
    {
      id: "P6",
      slug: "generation-fidelity",
      title: "Generation fidelity",
      summary: "Checking that the generated answer conveys the opinion distribution it was given.",
      detail: "Retrieval can be well calibrated and the generator can still collapse it into a single consensus view. Pairwise preference judgments (human or LLM) show which answer readers like, but not whether a reader can recover the opinion distribution from the answer. This problem asks for a direct fidelity measure between retrieved evidence and the reader's inferred distribution.",
      measure: "Distance between the retrieved opinion distribution and the distribution a reader (or calibrated judge) infers from the generated answer.",
      datasets: ["opiniobank", "opinionqa", "globalopinionqa"]
    },
    {
      id: "P7",
      slug: "joint-optimization",
      title: "Joint retrieval-generation optimization",
      summary: "Training retrieval and pluralistic generation together, end to end.",
      detail: "Opinion-aware retrieval and pluralistic alignment of the generator have been studied separately. This problem asks for systems that optimize both layers jointly so the full pipeline, from index to answer, preserves the population's opinion distribution.",
      measure: "End-to-end fidelity (P6 metric) together with retrieval coverage (P3 metric) on the same queries.",
      datasets: ["opinionqa", "globalopinionqa", "opiniobank"]
    }
  ],

  // source: "paper" = used or cited in the ORAG papers, "suggested" = added by the tracker
  datasets: [
    {
      id: "yelp",
      name: "Yelp Open Dataset",
      domain: "Local business reviews",
      desc: "Reviews with star ratings and timestamps. WARP uses a ~14K hotel-review slice (10 entities, 60 queries).",
      access: "Free, Yelp dataset terms",
      url: "https://business.yelp.com/data/resources/open-dataset/",
      source: "paper"
    },
    {
      id: "opinrank",
      name: "OpinRank",
      domain: "Car and hotel reviews",
      desc: "Ganesan and Zhai (2012). WARP uses ~13K automotive reviews (10 entities, 60 queries).",
      access: "Public (UCI)",
      url: "https://archive.ics.uci.edu/dataset/205/opinrank+review+dataset",
      source: "paper"
    },
    {
      id: "opiniobank",
      name: "OpinioBank (OpinioRAG)",
      domain: "Hotel reviews",
      desc: "Nayeem and Rafiei (2025). 500 entities with large review sets, built for opinion-highlight generation. Used in the position paper's cross-domain evaluation.",
      access: "CC BY-NC-SA 4.0",
      url: "https://huggingface.co/datasets/tafseer-nayeem/OpinioBank",
      source: "paper"
    },
    {
      id: "sellerforums",
      name: "Seller forum corpus",
      domain: "E-commerce community forum",
      desc: "~8K posts from a public e-commerce seller forum, used in both ORAG papers. The processed snapshot is not released.",
      access: "Not released",
      url: null,
      source: "paper"
    },
    {
      id: "berds",
      name: "BERDS",
      domain: "Debatable questions",
      desc: "Chen and Choi (2025). Retrieval benchmark scoring whether the retrieved set covers multiple perspectives on a question.",
      access: "Public",
      url: "https://arxiv.org/abs/2409.18110",
      source: "paper"
    },
    {
      id: "pir",
      name: "PIR (Perspective-aware IR)",
      domain: "Perspective retrieval",
      desc: "Zhao et al. (2024). Measures whether retrievers surface documents matching a requested perspective, and retriever bias.",
      access: "Public",
      url: "https://arxiv.org/abs/2405.02714",
      source: "paper"
    },
    {
      id: "amazon2023",
      name: "Amazon Reviews 2023",
      domain: "Product reviews",
      desc: "Hou et al. (2024). Large-scale reviews with ratings, helpfulness votes, and timestamps across many product categories. Useful for scale and temporal studies.",
      access: "Public, research use",
      url: "https://amazon-reviews-2023.github.io/",
      source: "suggested"
    },
    {
      id: "opinionqa",
      name: "OpinionQA",
      domain: "Public opinion surveys",
      desc: "Santurkar et al. (2023). Survey questions with response distributions broken down by demographic group. A ready-made population target for fairness and fidelity work.",
      access: "Public",
      url: "https://github.com/tatsu-lab/opinions_qa",
      source: "suggested"
    },
    {
      id: "globalopinionqa",
      name: "GlobalOpinionQA",
      domain: "Cross-national surveys",
      desc: "Durmus et al. (2023). Survey questions with per-country response distributions.",
      access: "Public",
      url: "https://huggingface.co/datasets/Anthropic/llm_global_opinions",
      source: "suggested"
    }
  ],

  solutions: [
    {
      id: "warp",
      name: "WARP",
      title: "WARP: Wasserstein-Aligned RAG for Population Opinions",
      authors: "Aman Singh Thakur, Aditya Agrawal, Alwarappan Nakkiran, Alex Karlsson",
      venue: "EMNLP 2026 Industry Track",
      date: "2026-08",
      url: "https://aclanthology.org/2026.emnlp-industry.158/",
      arxiv: "https://arxiv.org/abs/2608.22859",
      problems: ["P3"],
      summary: "Post-retrieval re-ranking that selects k documents whose 7-bin sentiment-intensity distribution minimizes Wasserstein-1 distance to the entity's population target, with optional pool expansion (Entity-Gated or Adaptive) to recover missing sentiment poles. Three re-rankers cover dense pools (W1 Minimizer), sparse pools (W1-MMR), and a tuning-free fallback (WassRank OT). A five-judge LLM panel preferred WARP-generated answers in 86% of decided comparisons at k = 5."
    }
  ],

  leaderboards: {
    P3: {
      setting: "Post-retrieval re-ranking. 200 candidates per query, k = 20 selected. Target: per-entity corpus sentiment-intensity distribution over 7 ordinal bins.",
      source: "WARP, Table 1",
      benchmarks: [
        { id: "yelp", name: "Yelp Hotels", dataset: "yelp", note: "14K docs · 10 entities · 60 queries" },
        { id: "opinrank", name: "OpinRank Cars", dataset: "opinrank", note: "13K docs · 10 entities · 60 queries" },
        { id: "seller", name: "Seller Forums", dataset: "sellerforums", note: "8K docs · 6 entities · 36 queries · corpus not released" }
      ],
      // w1: Wasserstein-1 to target (lower is better). em: entity match rate %. latency in ms.
      entries: [
        { method: "Top-k (similarity)", solution: null, latency: 0,
          scores: { seller: { w1: 10.33, em: 42.9 }, yelp: { w1: 13.60, em: 40.1 }, opinrank: { w1: 13.33, em: 27.0 } } },
        { method: "MMR", solution: null, latency: 12,
          scores: { seller: { w1: 10.31, em: 43.5 }, yelp: { w1: 8.67, em: 14.2 }, opinrank: { w1: 9.64, em: 11.3 } } },
        { method: "DPP", solution: null, latency: 45,
          scores: { seller: { w1: 11.69, em: 41.2 }, yelp: { w1: 5.63, em: 78.8 }, opinrank: { w1: 7.38, em: 69.2 } } },
        { method: "OpinionMMR", solution: null, latency: 12,
          scores: { seller: { w1: 10.44, em: 43.5 }, yelp: { w1: 8.59, em: 12.4 }, opinrank: { w1: 10.02, em: 10.6 } } },
        { method: "KL (JS) Minimizer", solution: null, latency: 9,
          scores: { seller: { w1: 8.87, em: 51.4 }, yelp: { w1: 3.00, em: 93.8 }, opinrank: { w1: 4.54, em: 85.8 } } },
        { method: "W1-MMR", solution: "warp", latency: 154,
          scores: { seller: { w1: 5.86, em: 44.6 }, yelp: { w1: 4.02, em: 19.4 }, opinrank: { w1: 3.41, em: 21.8 } } },
        { method: "W1 Minimizer", solution: "warp", latency: 9,
          scores: { seller: { w1: 8.84, em: 51.4 }, yelp: { w1: 2.76, em: 93.8 }, opinrank: { w1: 4.14, em: 85.8 } } },
        { method: "WassRank OT", solution: "warp", latency: 89,
          scores: { seller: { w1: 5.71, em: 44.4 }, yelp: { w1: 2.52, em: 92.2 }, opinrank: { w1: 3.87, em: 82.9, note: "Shared FAISS index across entities" } } },
        { method: "Entity-Gated + W1 Minimizer", solution: "warp", latency: 13,
          scores: { seller: { w1: 8.59, em: 63.5 }, yelp: { w1: 1.52, em: 99.2 }, opinrank: { w1: 4.14, em: 85.8 } } },
        { method: "Adaptive Expansion + W1 Minimizer", solution: "warp", latency: 8,
          scores: { seller: { w1: 8.59, em: 63.5 }, yelp: { w1: 1.66, em: 95.9 }, opinrank: { w1: 4.14, em: 85.8 } } }
      ]
    }
  }
};
