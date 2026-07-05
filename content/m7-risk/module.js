/* Module 7 - Risk management */
QP.registerModule({
  id: "m7-risk",
  order: 7,
  accent: "#BE123C",
  title: { en: "Risk management", vi: "Quản trị rủi ro" },
  subtitle: {
    en: "Measuring and controlling the risk of loss - Value at Risk, Expected Shortfall, Monte-Carlo, backtesting, and the tail risk that models routinely miss.",
    vi: "Đo lường và kiểm soát rủi ro thua lỗ - Giá trị chịu rủi ro, Tổn thất kỳ vọng, Monte-Carlo, kiểm định, và rủi ro đuôi mà mô hình thường bỏ sót."
  },
  lessons: [
    {
      id: "l1-var",
      minutes: 14,
      title: { en: "Value at Risk", vi: "Giá trị chịu rủi ro (VaR)" },
      quiz: [
        {
          q: {
            en: "A 1-day 99% VaR of $1M means:",
            vi: "VaR 1 ngày mức 99% bằng $1 triệu nghĩa là:"
          },
          options: [
            { en: "The most you can ever lose in a day is $1M.", vi: "Số tiền lớn nhất bạn có thể mất trong một ngày là $1 triệu." },
            { en: "On about 1 day in 100, the loss is expected to exceed $1M; on the other 99 it should not.", vi: "Vào khoảng 1 ngày trong 100, khoản lỗ dự kiến vượt $1 triệu; 99 ngày còn lại thì không." },
            { en: "You will lose exactly $1M tomorrow.", vi: "Bạn sẽ mất đúng $1 triệu vào ngày mai." },
            { en: "The average daily loss is $1M.", vi: "Khoản lỗ trung bình mỗi ngày là $1 triệu." }
          ],
          answer: 1,
          explain: {
            en: "VaR is a quantile of the loss distribution, not a maximum. A 99% VaR is the loss threshold breached with only 1% probability - roughly 1 day in 100. It says nothing about how much worse than $1M the loss can be when it does breach; that gap is exactly what Expected Shortfall fixes (Lesson 2).",
            vi: "VaR là một phân vị của phân phối lỗ, không phải mức tối đa. VaR 99% là ngưỡng lỗ chỉ bị vượt với xác suất 1% - chừng 1 ngày trong 100. Nó không nói gì về việc khi bị vượt thì lỗ có thể tệ hơn $1 triệu bao nhiêu; đúng khoảng trống đó là thứ Tổn thất kỳ vọng khắc phục (Bài 2)."
          }
        },
        {
          q: {
            en: "A 1-day VaR is $2M. Under the square-root-of-time rule, the 9-day VaR is approximately:",
            vi: "VaR 1 ngày là $2 triệu. Theo quy tắc căn bậc hai của thời gian, VaR 9 ngày xấp xỉ:"
          },
          options: [
            { en: "$18M - multiply by the horizon.", vi: "$18 triệu - nhân với chân trời thời gian." },
            { en: "$6M - multiply by the square root of the horizon (√9 = 3).", vi: "$6 triệu - nhân với căn bậc hai của chân trời (√9 = 3)." },
            { en: "$2M - VaR does not scale with time.", vi: "$2 triệu - VaR không co giãn theo thời gian." },
            { en: "$0.67M - divide by 3.", vi: "$0.67 triệu - chia cho 3." }
          ],
          answer: 1,
          explain: {
            en: "Assuming i.i.d. returns with zero mean, volatility scales with √h, so VaR does too: VaR(h) = VaR(1)·√h = 2·√9 = 2·3 = $6M. The rule inherits the same assumptions as the √t scaling of volatility in Module 2, and breaks when returns are autocorrelated or fat-tailed.",
            vi: "Giả định lợi suất i.i.d. trung bình bằng 0, biến động co giãn theo √h, nên VaR cũng vậy: VaR(h) = VaR(1)·√h = 2·√9 = 2·3 = $6 triệu. Quy tắc này thừa hưởng cùng giả định như co giãn √t của biến động ở Chương 2, và hỏng khi lợi suất tự tương quan hoặc đuôi dày."
          }
        }
      ]
    },
    {
      id: "l2-expected-shortfall",
      minutes: 14,
      title: { en: "Expected Shortfall and coherent risk", vi: "Tổn thất kỳ vọng (ES) và rủi ro nhất quán" },
      quiz: [
        {
          q: {
            en: "Which coherence axiom does VaR fail, and why does it matter?",
            vi: "VaR vi phạm tiên đề nhất quán nào, và vì sao điều đó quan trọng?"
          },
          options: [
            { en: "Monotonicity - VaR can rank a worse portfolio as safer.", vi: "Tính đơn điệu - VaR có thể xếp một danh mục tệ hơn là an toàn hơn." },
            { en: "Sub-additivity - VaR of a combined portfolio can exceed the sum of the parts, penalizing diversification.", vi: "Tính dưới cộng (sub-additivity) - VaR của danh mục gộp có thể lớn hơn tổng VaR các phần, phạt việc đa dạng hoá." },
            { en: "Positive homogeneity - VaR ignores position size.", vi: "Tính thuần nhất dương - VaR bỏ qua quy mô vị thế." },
            { en: "Translation invariance - VaR ignores cash.", vi: "Tính bất biến tịnh tiến - VaR bỏ qua tiền mặt." }
          ],
          answer: 1,
          explain: {
            en: "VaR is not sub-additive in general: for some (often fat-tailed or skewed) positions, VaR(A+B) > VaR(A) + VaR(B), so merging books can look riskier than holding them apart - the opposite of what diversification should reward. Expected Shortfall averages the tail beyond VaR and is sub-additive, hence coherent (Artzner et al.).",
            vi: "VaR nói chung không dưới cộng: với một số vị thế (thường đuôi dày hoặc lệch), VaR(A+B) > VaR(A) + VaR(B), nên gộp sổ có thể trông rủi ro hơn giữ riêng - trái ngược điều mà đa dạng hoá đáng được thưởng. Tổn thất kỳ vọng lấy trung bình phần đuôi vượt VaR và có tính dưới cộng, nên nhất quán (Artzner và cộng sự)."
          }
        },
        {
          q: {
            en: "For a normal loss distribution, how does Expected Shortfall compare to VaR at the same confidence?",
            vi: "Với phân phối lỗ chuẩn, Tổn thất kỳ vọng so với VaR ở cùng mức tin cậy thế nào?"
          },
          options: [
            { en: "ES is always smaller than VaR.", vi: "ES luôn nhỏ hơn VaR." },
            { en: "ES equals VaR exactly.", vi: "ES đúng bằng VaR." },
            { en: "ES is larger than VaR, because it averages the losses in the tail beyond the VaR threshold.", vi: "ES lớn hơn VaR, vì nó lấy trung bình các khoản lỗ ở đuôi vượt ngưỡng VaR." },
            { en: "ES can be negative even when VaR is positive.", vi: "ES có thể âm ngay cả khi VaR dương." }
          ],
          answer: 2,
          explain: {
            en: "ES conditions on being past the VaR quantile and averages those losses, so ES ≥ VaR always. Under the normal, ES_c = μ + σ·φ(z_c)/(1−c); at 97.5% ES ≈ 99% VaR, which is roughly why Basel's FRTB replaced 99% VaR with 97.5% ES - a coherent measure that also captures tail depth.",
            vi: "ES lấy điều kiện đã vượt phân vị VaR rồi trung bình các khoản lỗ đó, nên ES ≥ VaR luôn đúng. Với chuẩn, ES_c = μ + σ·φ(z_c)/(1−c); ở 97.5% thì ES ≈ VaR 99%, đây đại khái là lý do FRTB của Basel thay VaR 99% bằng ES 97.5% - một thước đo nhất quán đồng thời nắm bắt độ sâu của đuôi."
          }
        }
      ]
    },
    {
      id: "l3-monte-carlo",
      minutes: 13,
      title: { en: "Monte-Carlo simulation for risk", vi: "Mô phỏng Monte-Carlo cho rủi ro" },
      quiz: [
        {
          q: {
            en: "What is Monte-Carlo VaR's main advantage over the parametric method?",
            vi: "Ưu điểm chính của VaR Monte-Carlo so với phương pháp tham số là gì?"
          },
          options: [
            { en: "It requires no assumptions at all.", vi: "Nó không cần giả định nào cả." },
            { en: "It can handle nonlinear payoffs (options) and non-normal return distributions by revaluing the full portfolio in each scenario.", vi: "Nó xử lý được các khoản chi trả phi tuyến (quyền chọn) và phân phối lợi suất phi chuẩn bằng cách định giá lại toàn danh mục trong từng kịch bản." },
            { en: "It is always faster to compute.", vi: "Nó luôn tính nhanh hơn." },
            { en: "It eliminates model risk.", vi: "Nó loại bỏ rủi ro mô hình." }
          ],
          answer: 1,
          explain: {
            en: "Parametric VaR assumes a linear portfolio and (usually) normal returns. Monte-Carlo instead draws many scenarios - optionally correlated via the Cholesky factor of Σ from Module 1 - and fully revalues the book, including options whose payoff bends. The costs are compute time and dependence on the input distribution you choose; it does not remove model risk.",
            vi: "VaR tham số giả định danh mục tuyến tính và (thường) lợi suất chuẩn. Monte-Carlo thay vào đó rút nhiều kịch bản - có thể tương quan qua thừa số Cholesky của Σ ở Chương 1 - và định giá lại trọn vẹn cả sổ, gồm cả quyền chọn có chi trả cong. Cái giá là thời gian tính toán và sự phụ thuộc vào phân phối đầu vào bạn chọn; nó không xoá bỏ rủi ro mô hình."
          }
        }
      ]
    },
    {
      id: "l4-backtesting-var",
      minutes: 13,
      title: { en: "Backtesting VaR and stress testing", vi: "Kiểm định VaR và kiểm tra sức chịu đựng" },
      quiz: [
        {
          q: {
            en: "Over 250 trading days, roughly how many breaches of a 99% 1-day VaR do you expect if the model is well-calibrated?",
            vi: "Trong 250 ngày giao dịch, nếu mô hình hiệu chỉnh tốt thì kỳ vọng bao nhiêu lần vượt VaR 99% 1 ngày?"
          },
          options: [
            { en: "About 25 - 10% of days.", vi: "Khoảng 25 - 10% số ngày." },
            { en: "About 2 to 3 - roughly 1% of 250 days.", vi: "Khoảng 2 đến 3 - chừng 1% của 250 ngày." },
            { en: "Zero - a good model is never breached.", vi: "Không lần nào - mô hình tốt không bao giờ bị vượt." },
            { en: "About 12 - 5% of days.", vi: "Khoảng 12 - 5% số ngày." }
          ],
          answer: 1,
          explain: {
            en: "A 99% VaR should be exceeded 1% of the time, so 0.01 × 250 ≈ 2.5 breaches per year is the expected count. Far more breaches (Basel's red zone) means the model understates risk; far fewer means it is too conservative. The Kupiec proportion-of-failures test formalizes 'is the observed breach rate consistent with 1%?'",
            vi: "VaR 99% lẽ ra bị vượt 1% thời gian, nên 0.01 × 250 ≈ 2.5 lần vượt mỗi năm là con số kỳ vọng. Vượt nhiều hơn hẳn (vùng đỏ của Basel) nghĩa là mô hình đánh giá thấp rủi ro; ít hơn hẳn nghĩa là quá thận trọng. Kiểm định tỷ lệ thất bại Kupiec chính thức hoá câu hỏi 'tỷ lệ vượt quan sát có nhất quán với 1% không?'"
          }
        },
        {
          q: {
            en: "Why is stress testing a necessary complement to statistical VaR?",
            vi: "Vì sao kiểm tra sức chịu đựng (stress testing) là bổ sung cần thiết cho VaR thống kê?"
          },
          options: [
            { en: "It replaces VaR entirely.", vi: "Nó thay thế hoàn toàn VaR." },
            { en: "VaR is estimated from a recent sample that may not contain the rare, severe scenarios; stress tests impose explicit historical or hypothetical shocks the data never showed.", vi: "VaR ước lượng từ một mẫu gần đây có thể không chứa các kịch bản hiếm và nghiêm trọng; stress test áp các cú sốc lịch sử hoặc giả định rõ ràng mà dữ liệu chưa từng cho thấy." },
            { en: "Stress tests are cheaper to compute.", vi: "Stress test tính rẻ hơn." },
            { en: "Regulators forbid VaR.", vi: "Cơ quan quản lý cấm VaR." }
          ],
          answer: 1,
          explain: {
            en: "A VaR model only knows the sample it was fit on; a calm window produces a reassuring, dangerously low VaR. Stress testing deliberately applies shocks like 2008 or a hypothetical rate spike to see what the book loses when the tail actually arrives - covering the scenarios the statistics missed.",
            vi: "Mô hình VaR chỉ biết mẫu nó được khớp; một giai đoạn yên ả cho ra VaR trấn an nhưng thấp một cách nguy hiểm. Stress test cố ý áp các cú sốc như 2008 hay một cú tăng lãi suất giả định để xem sổ mất bao nhiêu khi đuôi thực sự tới - bao phủ những kịch bản mà thống kê bỏ lỡ."
          }
        }
      ]
    },
    {
      id: "l5-tail-risk",
      minutes: 13,
      title: { en: "Tail risk and the limits of models", vi: "Rủi ro đuôi và giới hạn của mô hình" },
      quiz: [
        {
          q: {
            en: "Extreme value theory (EVT) improves tail risk estimates mainly by:",
            vi: "Lý thuyết giá trị cực trị (EVT) cải thiện ước lượng rủi ro đuôi chủ yếu bằng cách:"
          },
          options: [
            { en: "Assuming the whole distribution is normal.", vi: "Giả định toàn bộ phân phối là chuẩn." },
            { en: "Modeling only the tail directly (e.g. a Generalized Pareto fit to exceedances) instead of forcing one distribution on the whole return series.", vi: "Chỉ mô hình hoá trực tiếp phần đuôi (ví dụ khớp Pareto tổng quát cho các phần vượt ngưỡng) thay vì áp một phân phối lên toàn chuỗi lợi suất." },
            { en: "Using more of the central data and ignoring the tail.", vi: "Dùng nhiều dữ liệu trung tâm hơn và bỏ qua đuôi." },
            { en: "Guaranteeing losses never exceed VaR.", vi: "Bảo đảm lỗ không bao giờ vượt VaR." }
          ],
          answer: 1,
          explain: {
            en: "EVT fits the extremes on their own terms - the peaks-over-threshold approach models exceedances with a Generalized Pareto distribution - so the fitted tail is not distorted by the bulk of ordinary days. This captures the fat tails Module 1 warned about far better than a normal, though no model removes the deep uncertainty of rare events.",
            vi: "EVT khớp các cực trị theo cách riêng của chúng - phương pháp đỉnh-vượt-ngưỡng mô hình hoá các phần vượt bằng phân phối Pareto tổng quát - nên phần đuôi khớp được không bị bóp méo bởi khối ngày bình thường. Cách này nắm bắt đuôi dày mà Chương 1 cảnh báo tốt hơn nhiều so với chuẩn, dù không mô hình nào xoá được sự bất định sâu của các sự kiện hiếm."
          }
        },
        {
          q: {
            en: "In a crisis like 2008, what happens to diversification benefits and why is it dangerous?",
            vi: "Trong khủng hoảng như 2008, lợi ích đa dạng hoá xảy ra gì và vì sao nguy hiểm?"
          },
          options: [
            { en: "Correlations fall toward zero, so diversification works better.", vi: "Tương quan giảm về 0, nên đa dạng hoá hiệu quả hơn." },
            { en: "Correlations rise toward 1 as everything sells off together, so diversification vanishes exactly when it is needed most.", vi: "Tương quan tăng về 1 khi mọi thứ cùng bị bán tháo, nên đa dạng hoá biến mất đúng lúc cần nhất." },
            { en: "Volatility drops, making positions safer.", vi: "Biến động giảm, khiến vị thế an toàn hơn." },
            { en: "Liquidity improves as buyers appear.", vi: "Thanh khoản cải thiện khi người mua xuất hiện." }
          ],
          answer: 1,
          explain: {
            en: "The covariance matrix estimated in calm markets (Module 1) underestimates crisis correlations. In a panic, cross-asset correlations spike toward 1 and liquidity dries up, so the hedges that a model assumed would offset each other all lose at once. LTCM in 1998 and 2008 are the canonical lessons: model risk and correlation breakdown, not bad luck alone.",
            vi: "Ma trận hiệp phương sai ước lượng trong thị trường yên ả (Chương 1) đánh giá thấp tương quan khủng hoảng. Khi hoảng loạn, tương quan chéo tài sản vọt về 1 và thanh khoản cạn, nên các phòng hộ mà mô hình tưởng sẽ bù trừ lại cùng lỗ một lúc. LTCM 1998 và 2008 là bài học kinh điển: rủi ro mô hình và sự sụp đổ tương quan, không chỉ là xui rủi."
          }
        }
      ]
    }
  ]
});
