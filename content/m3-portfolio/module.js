/* Module 3 - Portfolio theory */
QP.registerModule({
  id: "m3-portfolio",
  order: 3,
  accent: "#7C3AED",
  title: { en: "Portfolio theory", vi: "Lý thuyết danh mục" },
  subtitle: {
    en: "How to combine risky assets - diversification, the efficient frontier, the Capital Market Line, and how the market prices risk (CAPM and factors).",
    vi: "Cách kết hợp các tài sản rủi ro - đa dạng hoá, biên hiệu quả, đường thị trường vốn, và cách thị trường định giá rủi ro (CAPM và các nhân tố)."
  },
  lessons: [
    {
      id: "l1-diversification",
      minutes: 13,
      title: { en: "Diversification and the only free lunch", vi: "Đa dạng hoá và bữa trưa miễn phí duy nhất" },
      quiz: [
        {
          q: {
            en: "You hold an equal-weight portfolio of n assets, each with the same variance σ² and the same pairwise covariance c > 0. As n grows very large, portfolio variance approaches:",
            vi: "Bạn nắm một danh mục trọng số bằng nhau gồm n tài sản, mỗi cái có cùng phương sai σ² và cùng hiệp phương sai từng cặp c > 0. Khi n rất lớn, phương sai danh mục tiến tới:"
          },
          options: [
            { en: "Zero - risk can always be fully diversified away.", vi: "Bằng 0 - rủi ro luôn có thể được đa dạng hoá triệt để." },
            { en: "The average covariance c - the diagonal (own-variance) term vanishes but the shared covariance remains.", vi: "Hiệp phương sai trung bình c - số hạng đường chéo (phương sai riêng) biến mất nhưng hiệp phương sai chung vẫn còn." },
            { en: "σ² - variance is unchanged by adding assets.", vi: "σ² - phương sai không đổi khi thêm tài sản." },
            { en: "σ²/n forever, shrinking to zero.", vi: "σ²/n mãi mãi, co về 0." }
          ],
          answer: 1,
          explain: {
            en: "σ_p² = σ²/n + (1 − 1/n)·c. The first term is idiosyncratic risk, which decays like 1/n and disappears. The second term tends to c, the average covariance - this is systematic (undiversifiable) risk. No matter how many names you add, you cannot fall below the common covariance.",
            vi: "σ_p² = σ²/n + (1 − 1/n)·c. Số hạng đầu là rủi ro riêng lẻ, giảm như 1/n và biến mất. Số hạng thứ hai tiến tới c, hiệp phương sai trung bình - đây là rủi ro hệ thống (không đa dạng hoá được). Dù thêm bao nhiêu mã, bạn không thể xuống dưới hiệp phương sai chung."
          }
        },
        {
          q: {
            en: "Why is diversification often called \"the only free lunch\" in finance?",
            vi: "Vì sao đa dạng hoá thường được gọi là \"bữa trưa miễn phí duy nhất\" trong tài chính?"
          },
          options: [
            { en: "It raises expected return without any effort.", vi: "Nó nâng lợi suất kỳ vọng mà không tốn công sức." },
            { en: "It can reduce risk without necessarily lowering expected return, because idiosyncratic risk earns no reward.", vi: "Nó có thể giảm rủi ro mà không nhất thiết hạ lợi suất kỳ vọng, vì rủi ro riêng lẻ không được đền bù." },
            { en: "It guarantees a profit in every market.", vi: "Nó bảo đảm lợi nhuận trong mọi thị trường." },
            { en: "It removes systematic risk entirely.", vi: "Nó loại bỏ hoàn toàn rủi ro hệ thống." }
          ],
          answer: 1,
          explain: {
            en: "The expected return of a portfolio is the weighted average of its assets' expected returns, but its risk is less than the weighted average of their risks whenever correlations are below 1. You give up nothing in expectation yet lower variance - a genuine free improvement. The catch: only diversifiable (idiosyncratic) risk is removed; systematic risk stays.",
            vi: "Lợi suất kỳ vọng của danh mục là bình quân gia quyền lợi suất kỳ vọng các tài sản, nhưng rủi ro của nó nhỏ hơn bình quân gia quyền rủi ro của chúng bất cứ khi nào tương quan dưới 1. Bạn không mất gì về kỳ vọng mà vẫn hạ được phương sai - một cải thiện miễn phí thực sự. Điểm gài: chỉ rủi ro đa dạng hoá được (riêng lẻ) bị loại; rủi ro hệ thống vẫn còn."
          }
        }
      ]
    },
    {
      id: "l2-mean-variance",
      minutes: 14,
      title: { en: "Mean-variance portfolios", vi: "Danh mục kỳ vọng - phương sai" },
      quiz: [
        {
          q: {
            en: "For a two-asset portfolio with weights w and 1−w, lowering the correlation ρ between the assets does what to the risk-return curve?",
            vi: "Với danh mục hai tài sản trọng số w và 1−w, hạ tương quan ρ giữa hai tài sản làm gì với đường rủi ro - lợi suất?"
          },
          options: [
            { en: "Nothing - only the weights matter.", vi: "Không gì cả - chỉ trọng số mới quan trọng." },
            { en: "It bows the curve further to the left, meaning less risk for the same expected return.", vi: "Nó uốn đường cong lệch thêm sang trái, tức ít rủi ro hơn với cùng lợi suất kỳ vọng." },
            { en: "It shifts the whole curve upward to higher returns.", vi: "Nó dịch cả đường cong lên lợi suất cao hơn." },
            { en: "It makes the curve a straight line always.", vi: "Nó luôn làm đường cong thành đường thẳng." }
          ],
          answer: 1,
          explain: {
            en: "Expected return is linear in w regardless of correlation, but portfolio variance carries the term 2w(1−w)ρσ₁σ₂. The lower ρ is, the smaller that term, so the same expected return is reached at lower risk - the curve bows left. At ρ = 1 the frontier is a straight line (no diversification benefit); at ρ = −1 it can bend all the way to zero risk.",
            vi: "Lợi suất kỳ vọng tuyến tính theo w bất kể tương quan, nhưng phương sai danh mục mang số hạng 2w(1−w)ρσ₁σ₂. ρ càng nhỏ, số hạng đó càng nhỏ, nên cùng lợi suất kỳ vọng đạt được ở mức rủi ro thấp hơn - đường cong uốn sang trái. Ở ρ = 1 biên là đường thẳng (không lợi ích đa dạng hoá); ở ρ = −1 nó có thể uốn hẳn về rủi ro bằng 0."
          }
        },
        {
          q: {
            en: "The minimum-variance weight for asset 1 is w* = (σ₂² − ρσ₁σ₂)/(σ₁² + σ₂² − 2ρσ₁σ₂). If the two assets have equal volatility (σ₁ = σ₂), what is w*?",
            vi: "Trọng số phương sai nhỏ nhất cho tài sản 1 là w* = (σ₂² − ρσ₁σ₂)/(σ₁² + σ₂² − 2ρσ₁σ₂). Nếu hai tài sản có biến động bằng nhau (σ₁ = σ₂), w* bằng bao nhiêu?"
          },
          options: [
            { en: "It depends on ρ in a complicated way.", vi: "Nó phụ thuộc ρ theo cách phức tạp." },
            { en: "Exactly 0.5 - with equal volatilities the minimum-variance portfolio is equal-weighted, whatever ρ is.", vi: "Đúng bằng 0.5 - với biến động bằng nhau, danh mục phương sai nhỏ nhất là trọng số bằng nhau, bất kể ρ." },
            { en: "1.0 - put everything in asset 1.", vi: "1.0 - bỏ hết vào tài sản 1." },
            { en: "0 - short asset 1 fully.", vi: "0 - bán khống hoàn toàn tài sản 1." }
          ],
          answer: 1,
          explain: {
            en: "Set σ₁ = σ₂ = σ. Numerator = σ² − ρσ² = σ²(1−ρ); denominator = 2σ² − 2ρσ² = 2σ²(1−ρ). The ratio is 1/2 for any ρ ≠ 1. By symmetry, two equally risky assets are best balanced 50/50. The formula only tilts away from 50/50 when the volatilities differ.",
            vi: "Đặt σ₁ = σ₂ = σ. Tử số = σ² − ρσ² = σ²(1−ρ); mẫu số = 2σ² − 2ρσ² = 2σ²(1−ρ). Tỷ số là 1/2 với mọi ρ ≠ 1. Do đối xứng, hai tài sản rủi ro như nhau được cân tốt nhất 50/50. Công thức chỉ lệch khỏi 50/50 khi biến động khác nhau."
          }
        }
      ]
    },
    {
      id: "l3-efficient-frontier",
      minutes: 14,
      title: { en: "The efficient frontier", vi: "Biên hiệu quả" },
      quiz: [
        {
          q: {
            en: "What defines the efficient frontier among all feasible portfolios?",
            vi: "Điều gì định nghĩa biên hiệu quả trong số mọi danh mục khả thi?"
          },
          options: [
            { en: "The portfolios with the highest expected return, ignoring risk.", vi: "Các danh mục có lợi suất kỳ vọng cao nhất, bỏ qua rủi ro." },
            { en: "The upper edge of the feasible set: for each level of risk, the portfolio with the maximum expected return (equivalently, minimum risk for a target return).", vi: "Cạnh trên của tập khả thi: với mỗi mức rủi ro, danh mục có lợi suất kỳ vọng lớn nhất (tương đương, rủi ro nhỏ nhất với một lợi suất mục tiêu)." },
            { en: "All portfolios that contain every asset.", vi: "Mọi danh mục chứa tất cả tài sản." },
            { en: "The single global minimum-variance portfolio only.", vi: "Chỉ riêng danh mục phương sai nhỏ nhất toàn cục." }
          ],
          answer: 1,
          explain: {
            en: "A portfolio is efficient if no other feasible portfolio offers more expected return for the same risk (or less risk for the same return). Plotting all portfolios in risk-return space, these dominant ones trace the upper-left boundary of the feasible region. Everything below the frontier is dominated and rational investors ignore it.",
            vi: "Một danh mục là hiệu quả nếu không danh mục khả thi nào khác cho lợi suất kỳ vọng cao hơn ở cùng rủi ro (hoặc rủi ro thấp hơn ở cùng lợi suất). Vẽ mọi danh mục trong không gian rủi ro - lợi suất, những cái vượt trội này vạch ra biên trên - trái của vùng khả thi. Mọi thứ dưới biên đều bị lấn át và nhà đầu tư hợp lý bỏ qua."
          }
        },
        {
          q: {
            en: "Markowitz optimization is famously fragile in practice. What is the main reason?",
            vi: "Tối ưu Markowitz nổi tiếng mong manh trong thực tế. Lý do chính là gì?"
          },
          options: [
            { en: "The math is only approximate.", vi: "Toán chỉ gần đúng." },
            { en: "It is extremely sensitive to estimation error in the inputs, especially expected returns, so tiny input changes swing the optimal weights wildly.", vi: "Nó cực nhạy với sai số ước lượng ở đầu vào, đặc biệt lợi suất kỳ vọng, nên thay đổi đầu vào nhỏ làm trọng số tối ưu xê dịch dữ dội." },
            { en: "It ignores the covariance matrix.", vi: "Nó bỏ qua ma trận hiệp phương sai." },
            { en: "It can only handle two assets.", vi: "Nó chỉ xử lý được hai tài sản." }
          ],
          answer: 1,
          explain: {
            en: "The optimizer treats noisy estimates as if they were exact. Because expected returns are estimated with huge standard errors (recall Module 1's SE = σ/√n), the optimizer aggressively loads on assets that merely look good in-sample - an \"error-maximizer.\" This is why practitioners add constraints, shrinkage, or robust methods, and why the equal-weight and minimum-variance portfolios often do better out-of-sample.",
            vi: "Bộ tối ưu coi các ước lượng nhiễu như thể chúng chính xác. Vì lợi suất kỳ vọng được ước lượng với sai số chuẩn khổng lồ (nhớ SE = σ/√n ở Chương 1), bộ tối ưu dồn mạnh vào tài sản chỉ trông đẹp trong mẫu - một \"cỗ máy phóng đại sai số.\" Đó là lý do người hành nghề thêm ràng buộc, co ngót (shrinkage), hoặc phương pháp bền vững, và vì sao danh mục trọng số bằng nhau và phương sai nhỏ nhất thường tốt hơn ngoài mẫu."
          }
        }
      ]
    },
    {
      id: "l4-cml-tangency",
      minutes: 14,
      title: { en: "The risk-free asset, the CML, and the tangency portfolio", vi: "Tài sản phi rủi ro, CML, và danh mục tiếp tuyến" },
      quiz: [
        {
          q: {
            en: "When you can borrow and lend at the risk-free rate, the set of best portfolios becomes a straight line. What determines which risky portfolio that line touches?",
            vi: "Khi bạn có thể vay và cho vay ở lãi suất phi rủi ro, tập danh mục tốt nhất trở thành một đường thẳng. Điều gì quyết định đường đó chạm vào danh mục rủi ro nào?"
          },
          options: [
            { en: "The global minimum-variance portfolio.", vi: "Danh mục phương sai nhỏ nhất toàn cục." },
            { en: "The tangency portfolio - the risky portfolio with the highest Sharpe ratio, where the line from rf is tangent to the efficient frontier.", vi: "Danh mục tiếp tuyến - danh mục rủi ro có tỷ số Sharpe cao nhất, nơi đường từ rf tiếp xúc biên hiệu quả." },
            { en: "The highest-return asset alone.", vi: "Riêng tài sản lợi suất cao nhất." },
            { en: "Any point on the frontier works equally.", vi: "Điểm nào trên biên cũng như nhau." }
          ],
          answer: 1,
          explain: {
            en: "Every line from rf to a risky portfolio has slope equal to that portfolio's Sharpe ratio, (E[R]−rf)/σ. To reach the highest possible line you rotate it up until it just touches the frontier - the point of tangency. That tangency portfolio maximizes Sharpe, and the line itself is the Capital Market Line.",
            vi: "Mỗi đường từ rf tới một danh mục rủi ro có độ dốc bằng tỷ số Sharpe của danh mục đó, (E[R]−rf)/σ. Để đạt đường cao nhất có thể, bạn xoay nó lên tới khi vừa chạm biên - điểm tiếp tuyến. Danh mục tiếp tuyến đó tối đa hoá Sharpe, và bản thân đường ấy là Đường thị trường vốn (CML)."
          }
        },
        {
          q: {
            en: "The two-fund separation theorem says every investor's optimal portfolio is:",
            vi: "Định lý phân tách hai quỹ nói danh mục tối ưu của mọi nhà đầu tư là:"
          },
          options: [
            { en: "A unique blend of assets specific to their personal views.", vi: "Một pha trộn tài sản độc nhất tuỳ theo quan điểm cá nhân của họ." },
            { en: "A mix of just two funds: the risk-free asset and the single tangency portfolio; only the split between them changes with risk appetite.", vi: "Một hỗn hợp chỉ gồm hai quỹ: tài sản phi rủi ro và danh mục tiếp tuyến duy nhất; chỉ tỷ lệ chia giữa chúng thay đổi theo khẩu vị rủi ro." },
            { en: "Entirely in the risk-free asset.", vi: "Hoàn toàn trong tài sản phi rủi ro." },
            { en: "Whatever the market index happens to be.", vi: "Bất cứ chỉ số thị trường nào đang có." }
          ],
          answer: 1,
          explain: {
            en: "Because everyone faces the same tangency portfolio (given the same rf and inputs), all investors hold that same portfolio of risky assets and simply choose how much to combine it with the risk-free asset. A cautious investor lends (holds cash plus tangency); an aggressive one borrows to lever up along the CML. Preferences pick the point on the line, not the risky mix.",
            vi: "Vì mọi người đối mặt cùng danh mục tiếp tuyến (với cùng rf và đầu vào), tất cả nhà đầu tư nắm cùng danh mục tài sản rủi ro đó và chỉ chọn kết hợp bao nhiêu với tài sản phi rủi ro. Nhà đầu tư thận trọng cho vay (giữ tiền mặt cộng tiếp tuyến); người quyết liệt vay để dùng đòn bẩy dọc CML. Sở thích chọn điểm trên đường, không chọn hỗn hợp rủi ro."
          }
        }
      ]
    },
    {
      id: "l5-capm",
      minutes: 14,
      title: { en: "CAPM, beta, and alpha", vi: "CAPM, beta, và alpha" },
      quiz: [
        {
          q: {
            en: "According to the CAPM, what kind of risk earns a risk premium?",
            vi: "Theo CAPM, loại rủi ro nào được đền bù bằng phần bù rủi ro?"
          },
          options: [
            { en: "Total volatility - the more an asset wiggles, the higher its expected return.", vi: "Tổng biến động - tài sản dao động càng nhiều, lợi suất kỳ vọng càng cao." },
            { en: "Only systematic risk, measured by beta; idiosyncratic risk is diversifiable and therefore unrewarded.", vi: "Chỉ rủi ro hệ thống, đo bằng beta; rủi ro riêng lẻ đa dạng hoá được nên không được đền bù." },
            { en: "Idiosyncratic risk only.", vi: "Chỉ rủi ro riêng lẻ." },
            { en: "No risk earns a premium.", vi: "Không rủi ro nào được đền bù." }
          ],
          answer: 1,
          explain: {
            en: "E[Ri] − rf = βi(E[Rm] − rf). Because every investor already holds the diversified market portfolio, they can shed idiosyncratic risk for free, so the market pays nothing to bear it. Only exposure to market-wide moves - beta - is compensated. Two stocks with the same beta command the same expected return no matter how jumpy one is individually.",
            vi: "E[Ri] − rf = βi(E[Rm] − rf). Vì mọi nhà đầu tư đã nắm danh mục thị trường đa dạng hoá, họ có thể loại rủi ro riêng lẻ miễn phí, nên thị trường không trả gì để gánh nó. Chỉ mức phơi nhiễm với biến động toàn thị trường - beta - được đền bù. Hai cổ phiếu cùng beta đòi cùng lợi suất kỳ vọng dù một cái riêng lẻ dao động mạnh đến đâu."
          }
        },
        {
          q: {
            en: "A fund returns 12% when the CAPM predicts 10% for its beta. What is its alpha, and what does it mean?",
            vi: "Một quỹ đạt lợi suất 12% khi CAPM dự đoán 10% cho beta của nó. Alpha của nó là bao nhiêu, và có nghĩa gì?"
          },
          options: [
            { en: "Alpha = 2%; return in excess of what its systematic risk justifies - the part not explained by beta.", vi: "Alpha = 2%; lợi suất vượt trên mức mà rủi ro hệ thống của nó biện minh - phần không giải thích được bằng beta." },
            { en: "Alpha = 12%; the total return.", vi: "Alpha = 12%; tổng lợi suất." },
            { en: "Alpha = 10%; the CAPM prediction.", vi: "Alpha = 10%; dự đoán CAPM." },
            { en: "Alpha = 0; alpha is always zero.", vi: "Alpha = 0; alpha luôn bằng 0." }
          ],
          answer: 0,
          explain: {
            en: "Alpha is the realized return minus the CAPM-required return: 12% − 10% = 2%. Positive alpha is performance beyond what taking market risk alone would give - the signature of genuine skill (or an omitted risk factor, or luck). In the strict CAPM world, competition should drive alpha to zero, which motivates the multi-factor models of the next lesson.",
            vi: "Alpha là lợi suất thực trừ lợi suất CAPM yêu cầu: 12% − 10% = 2%. Alpha dương là hiệu suất vượt trên mức mà chỉ gánh rủi ro thị trường mang lại - dấu hiệu của kỹ năng thực (hoặc một nhân tố rủi ro bị bỏ sót, hoặc may mắn). Trong thế giới CAPM chặt chẽ, cạnh tranh sẽ đẩy alpha về 0, điều thúc đẩy các mô hình đa nhân tố ở bài sau."
          }
        }
      ]
    },
    {
      id: "l6-factor-models",
      minutes: 13,
      title: { en: "Beyond one factor: APT and factor models", vi: "Vượt một nhân tố: APT và mô hình đa nhân tố" },
      quiz: [
        {
          q: {
            en: "What is the core intuition of Arbitrage Pricing Theory (APT) compared with the CAPM?",
            vi: "Trực giác cốt lõi của Lý thuyết định giá kinh doanh chênh lệch (APT) so với CAPM là gì?"
          },
          options: [
            { en: "Returns are driven by a single market factor, exactly like CAPM.", vi: "Lợi suất bị chi phối bởi một nhân tố thị trường duy nhất, y hệt CAPM." },
            { en: "Expected returns are a linear combination of exposures to several systematic factors, enforced by the absence of arbitrage rather than by everyone holding the market.", vi: "Lợi suất kỳ vọng là tổ hợp tuyến tính của mức phơi nhiễm với nhiều nhân tố hệ thống, được áp đặt bởi việc không có kinh doanh chênh lệch chứ không phải bởi mọi người nắm thị trường." },
            { en: "Prices are set purely at random.", vi: "Giá được đặt hoàn toàn ngẫu nhiên." },
            { en: "Idiosyncratic risk is priced.", vi: "Rủi ro riêng lẻ được định giá." }
          ],
          answer: 1,
          explain: {
            en: "APT (Ross, 1976) allows many systematic factors and derives pricing from a no-arbitrage condition: if a diversified portfolio had zero factor exposure but a nonzero expected excess return, traders would arbitrage it away. It needs far weaker assumptions than the CAPM and naturally accommodates multi-factor models like Fama-French.",
            vi: "APT (Ross, 1976) cho phép nhiều nhân tố hệ thống và suy ra định giá từ điều kiện không kinh doanh chênh lệch: nếu một danh mục đa dạng hoá có phơi nhiễm nhân tố bằng 0 nhưng lợi suất vượt trội kỳ vọng khác 0, giới giao dịch sẽ chênh lệch nó về 0. Nó cần giả định yếu hơn nhiều so với CAPM và tự nhiên chứa được các mô hình đa nhân tố như Fama-French."
          }
        },
        {
          q: {
            en: "In the Fama-French three-factor model, what do SMB and HML represent?",
            vi: "Trong mô hình ba nhân tố Fama-French, SMB và HML đại diện cho gì?"
          },
          options: [
            { en: "Two extra market indices.", vi: "Hai chỉ số thị trường phụ." },
            { en: "SMB (small minus big) is the size premium, HML (high minus low) is the value premium - returns to small-cap and to high book-to-market (value) stocks.", vi: "SMB (nhỏ trừ lớn) là phần bù quy mô, HML (cao trừ thấp) là phần bù giá trị - lợi suất của cổ phiếu vốn hoá nhỏ và của cổ phiếu book-to-market cao (giá trị)." },
            { en: "Two measures of idiosyncratic risk.", vi: "Hai thước đo rủi ro riêng lẻ." },
            { en: "The risk-free rate and inflation.", vi: "Lãi suất phi rủi ro và lạm phát." }
          ],
          answer: 1,
          explain: {
            en: "Fama and French (1993) added two factors to the market: SMB, the return of small-cap minus large-cap stocks, and HML, the return of high book-to-market (value) minus low (growth) stocks. Historically small and value stocks earned premia the single-factor CAPM could not explain. Later work added momentum (Carhart) and profitability/investment factors. Each factor is interpreted as a distinct systematic risk premium.",
            vi: "Fama và French (1993) thêm hai nhân tố vào thị trường: SMB, lợi suất cổ phiếu vốn hoá nhỏ trừ lớn, và HML, lợi suất cổ phiếu book-to-market cao (giá trị) trừ thấp (tăng trưởng). Trong lịch sử, cổ phiếu nhỏ và giá trị kiếm được phần bù mà CAPM một nhân tố không giải thích nổi. Công trình sau thêm động lượng (Carhart) và các nhân tố lợi nhuận/đầu tư. Mỗi nhân tố được diễn giải như một phần bù rủi ro hệ thống riêng biệt."
          }
        }
      ]
    }
  ]
});
