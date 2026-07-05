# Quant Path

An open, self-paced, **bilingual (English / Tiếng Việt)** course on **quantitative finance** - from the probability and statistics of returns to portfolio theory, stochastic calculus, derivatives pricing, risk management, and an interactive practice lab.

> Educational resource only. Nothing here is investment advice.

## What it is

A dependency-free static site (plain HTML/CSS/JS, no build step). Real mathematics is typeset with a **vendored copy of KaTeX** (no CDN, works offline). Progress - completed lessons and a day-streak - is saved to `localStorage` on the visitor's own device.

### Curriculum - 8 modules

1. **Foundations** - what quants do, returns (simple vs log), random variables, distributions (normal, log-normal, fat tails), covariance & correlation, and statistical estimation.
2. **Returns, risk & distributions** - measuring volatility, the stylized facts of markets, moments (skew & kurtosis), Sharpe/Sortino/information ratios, and drawdown.
3. **Portfolio theory** - diversification, mean-variance optimization, the efficient frontier, the Capital Market Line, CAPM & beta, and factor models.
4. **Financial time series** - stationarity & autocorrelation, AR/MA/ARMA, volatility clustering with ARCH/GARCH, EWMA, and cointegration / pairs trading.
5. **Stochastic calculus** - Brownian motion, geometric Brownian motion, Itô's lemma, stochastic differential equations, and the risk-neutral measure.
6. **Derivatives pricing** - forwards & futures, no-arbitrage, options & put-call parity, the binomial tree, Black-Scholes-Merton, the Greeks, and implied volatility.
7. **Risk management** - Value at Risk (historical, parametric, Monte-Carlo), Expected Shortfall & coherent measures, stress testing, and backtesting VaR.
8. **Quantitative trading** - alpha & signals, backtesting methodology & pitfalls (lookahead, survivorship, overfitting), transaction costs, and evaluating strategies honestly.

Every lesson has full mathematics, worked examples, callouts, and a self-check quiz - in both languages.

### Practice Lab

- **Monte-Carlo price paths** - simulate geometric Brownian motion, vary drift and volatility, and see how the terminal distribution behaves versus theory.
- **Portfolio frontier** - two risky assets, a live efficient frontier, the minimum-variance and tangency portfolios, and the Capital Market Line.
- **Black-Scholes pricer** - price European calls and puts with live Greeks and a payoff/value chart, and watch put-call parity hold.

Everything computes the real math in the browser - nothing is pre-recorded.

## Structure

```
index.html                     # shell: loads KaTeX, engine, lab, and content modules
assets/
  app.js                       # SPA engine: hash router, EN/VI i18n, progress, quiz, KaTeX
  lab.js                       # interactive simulators
  styles.css                   # theme (light/dark), layout, typography
  vendor/katex/                # vendored KaTeX (js/css/woff2 fonts)
content/<module>/
  module.js                    # self-registers the module (metadata + quizzes)
  <lesson>.en.html             # lesson body fragment (English)
  <lesson>.vi.html             # lesson body fragment (Vietnamese)
tools/validate.js              # content validator (fragments exist, quizzes well-formed, tags balanced)
```

Content sources referenced while writing: Hull (*Options, Futures, and Other Derivatives*), Shreve (*Stochastic Calculus for Finance*), Tsay (*Analysis of Financial Time Series*), Wilmott, Campbell-Lo-MacKinlay, Bodie-Kane-Marcus, and López de Prado (see the in-app *About* page).

## Running locally

Because lessons are fetched fragments, use a static server (not `file://`):

```
python3 -m http.server 8000     # then open http://localhost:8000
node tools/validate.js          # sanity-check all content
```

## Hosting

Deployed via GitHub Pages (Settings → Pages → Deploy from branch → `main` / root). A `.nojekyll` file is present so Pages serves the TeX-containing files as-is.
