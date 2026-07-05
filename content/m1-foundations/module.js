/* Module 1 - Foundations  (gold-standard reference module) */
QP.registerModule({
  id: "m1-foundations",
  order: 1,
  accent: "#0E8F86",
  title: { en: "Foundations", vi: "Nền tảng" },
  subtitle: {
    en: "What quants actually do, and the probability and statistics of returns that everything later is built on.",
    vi: "Quant thực sự làm gì, cùng xác suất và thống kê của lợi suất - nền móng cho mọi thứ về sau."
  },
  lessons: [
    {
      id: "l1-what-is-quant",
      minutes: 11,
      title: { en: "What quantitative finance is", vi: "Tài chính định lượng là gì" },
      quiz: [
        {
          q: {
            en: "Which statement best captures the quant approach to markets?",
            vi: "Phát biểu nào nắm bắt đúng nhất cách quant tiếp cận thị trường?"
          },
          options: [
            { en: "Predict tomorrow's price exactly using enough data.", vi: "Dự đoán chính xác giá ngày mai nếu có đủ dữ liệu." },
            { en: "Model the distribution of outcomes and price/hedge risk, accepting that individual moves are random.", vi: "Mô hình hoá phân phối của các kết cục và định giá/phòng hộ rủi ro, chấp nhận rằng từng biến động là ngẫu nhiên." },
            { en: "Avoid mathematics and rely on chart patterns.", vi: "Tránh toán học và dựa vào các mẫu hình biểu đồ." },
            { en: "Guarantee profit by removing all risk.", vi: "Bảo đảm lợi nhuận bằng cách loại bỏ mọi rủi ro." }
          ],
          answer: 1,
          explain: {
            en: "Quants do not claim to know the next tick. They model uncertainty - the distribution of returns - then price, hedge, and size positions against it. The randomness of any single move is a feature of the models, not a bug.",
            vi: "Quant không tuyên bố biết được nhịp giá kế tiếp. Họ mô hình hoá sự bất định - phân phối của lợi suất - rồi định giá, phòng hộ và cân trọng số vị thế dựa trên đó. Tính ngẫu nhiên của mỗi biến động là một đặc điểm của mô hình, không phải lỗi."
          }
        },
        {
          q: {
            en: "A model says an option is worth $5.00 but it trades at $5.02. A quant's first instinct should be to:",
            vi: "Một mô hình nói quyền chọn đáng giá $5.00 nhưng nó giao dịch ở $5.02. Phản xạ đầu tiên của một quant nên là:"
          },
          options: [
            { en: "Immediately bet the model is right and the market is wrong.", vi: "Lập tức đặt cược rằng mô hình đúng còn thị trường sai." },
            { en: "Ask what assumptions the model makes and whether they hold, before trusting a 0.4% gap.", vi: "Hỏi mô hình đang giả định gì và các giả định đó có đúng không, trước khi tin vào chênh lệch 0.4%." },
            { en: "Discard the model entirely.", vi: "Vứt bỏ hoàn toàn mô hình." },
            { en: "Assume the exchange made an error.", vi: "Cho rằng sàn giao dịch bị lỗi." }
          ],
          answer: 1,
          explain: {
            en: "\"All models are wrong, but some are useful.\" A tiny gap is far more likely to be a flaw in your assumptions (volatility input, dividends, funding) than free money. Humility about model risk is the core professional skill.",
            vi: "\"Mọi mô hình đều sai, nhưng vài mô hình hữu ích.\" Một chênh lệch nhỏ rất có thể là khiếm khuyết trong giả định của bạn (đầu vào biến động, cổ tức, chi phí vốn) hơn là tiền cho không. Sự khiêm tốn về rủi ro mô hình là kỹ năng nghề nghiệp cốt lõi."
          }
        }
      ]
    },
    {
      id: "l2-returns",
      minutes: 14,
      title: { en: "Returns: simple, log, and why it matters", vi: "Lợi suất: đơn, log, và vì sao quan trọng" },
      quiz: [
        {
          q: {
            en: "A stock goes from $100 to $110 then back to $100. What is the sum of the two simple returns, and what does that tell you?",
            vi: "Một cổ phiếu đi từ $100 lên $110 rồi về $100. Tổng hai lợi suất đơn là bao nhiêu, và điều đó nói lên gì?"
          },
          options: [
            { en: "0% - simple returns add up correctly over time.", vi: "0% - lợi suất đơn cộng dồn chính xác theo thời gian." },
            { en: "About −0.9% - simple returns do NOT add to zero over a round trip, which is why log returns are used for time aggregation.", vi: "Khoảng −0.9% - lợi suất đơn KHÔNG cộng lại bằng 0 sau một vòng khứ hồi, đó là lý do log return được dùng khi cộng theo thời gian." },
            { en: "+10% then −10% = 0% exactly.", vi: "+10% rồi −10% = 0% chính xác." },
            { en: "It is undefined.", vi: "Không xác định." }
          ],
          answer: 1,
          explain: {
            en: "+10% then −9.09% (10/110). They sum to +0.91%, not 0, even though price is unchanged. Log returns fix this: ln(110/100) + ln(100/110) = 0 exactly. Log returns are additive across time; simple returns are additive across assets in a portfolio.",
            vi: "+10% rồi −9.09% (10/110). Chúng cộng lại thành +0.91%, không phải 0, dù giá không đổi. Log return khắc phục điều này: ln(110/100) + ln(100/110) = 0 chính xác. Log return cộng được theo thời gian; lợi suất đơn cộng được theo tài sản trong một danh mục."
          }
        },
        {
          q: {
            en: "Daily log returns have a mean of 0.0004. Roughly annualize it (252 trading days).",
            vi: "Log return theo ngày có trung bình 0.0004. Hãy quy đổi ra năm (252 ngày giao dịch)."
          },
          options: [
            { en: "About 10% - multiply the mean by 252.", vi: "Khoảng 10% - nhân trung bình với 252." },
            { en: "About 0.4%.", vi: "Khoảng 0.4%." },
            { en: "About 1% - divide by 252.", vi: "Khoảng 1% - chia cho 252." },
            { en: "Cannot be annualized.", vi: "Không thể quy đổi ra năm." }
          ],
          answer: 0,
          explain: {
            en: "Mean log returns scale linearly with time: 0.0004 × 252 ≈ 0.1008, about 10% per year. (Volatility, by contrast, scales with the square root of time - the next module.)",
            vi: "Trung bình log return co giãn tuyến tính theo thời gian: 0.0004 × 252 ≈ 0.1008, khoảng 10% một năm. (Ngược lại, biến động co giãn theo căn bậc hai của thời gian - ở chương sau.)"
          }
        }
      ]
    },
    {
      id: "l3-random-variables",
      minutes: 13,
      title: { en: "Random variables, expectation, and variance", vi: "Biến ngẫu nhiên, kỳ vọng, và phương sai" },
      quiz: [
        {
          q: {
            en: "Why is variance defined with the square of the deviation, E[(X − μ)²], rather than just E[X − μ]?",
            vi: "Vì sao phương sai được định nghĩa bằng bình phương độ lệch, E[(X − μ)²], thay vì chỉ E[X − μ]?"
          },
          options: [
            { en: "Squaring is arbitrary; the mean deviation works equally well.", vi: "Bình phương là tuỳ tiện; độ lệch trung bình cũng tốt như vậy." },
            { en: "Because E[X − μ] is always zero, so it measures nothing; squaring makes deviations positive and penalizes large ones more.", vi: "Vì E[X − μ] luôn bằng 0, nên nó không đo được gì; bình phương làm các độ lệch dương và phạt nặng hơn những độ lệch lớn." },
            { en: "To make the units the same as X.", vi: "Để đơn vị giống với X." },
            { en: "Because prices cannot be negative.", vi: "Vì giá không thể âm." }
          ],
          answer: 1,
          explain: {
            en: "The average deviation from the mean is identically zero (positives cancel negatives), so it is useless as a spread measure. Squaring removes the sign and weights big misses heavily. Taking the square root gives the standard deviation, back in the original units.",
            vi: "Độ lệch trung bình so với kỳ vọng luôn bằng 0 (dương triệt tiêu âm), nên vô dụng để đo độ phân tán. Bình phương loại bỏ dấu và đánh trọng số nặng cho các sai lệch lớn. Lấy căn bậc hai cho ra độ lệch chuẩn, trở về đơn vị gốc."
          }
        },
        {
          q: {
            en: "If you double every return in a series (2X), what happens to the variance?",
            vi: "Nếu bạn nhân đôi mọi lợi suất trong một chuỗi (2X), phương sai thay đổi thế nào?"
          },
          options: [
            { en: "It doubles.", vi: "Tăng gấp đôi." },
            { en: "It quadruples - Var(aX) = a²·Var(X).", vi: "Tăng gấp bốn - Var(aX) = a²·Var(X)." },
            { en: "It stays the same.", vi: "Giữ nguyên." },
            { en: "It halves.", vi: "Giảm một nửa." }
          ],
          answer: 1,
          explain: {
            en: "Variance scales with the square of a constant: Var(aX) = a²Var(X). So doubling returns quadruples variance but only doubles the standard deviation, since SD(aX) = |a|·SD(X). This is exactly why leverage is dangerous - it scales volatility linearly but variance quadratically.",
            vi: "Phương sai co giãn theo bình phương hằng số: Var(aX) = a²Var(X). Vậy nhân đôi lợi suất làm phương sai gấp bốn nhưng độ lệch chuẩn chỉ gấp đôi, vì SD(aX) = |a|·SD(X). Đây chính là lý do đòn bẩy nguy hiểm - nó co giãn biến động tuyến tính nhưng phương sai theo bình phương."
          }
        }
      ]
    },
    {
      id: "l4-distributions",
      minutes: 15,
      title: { en: "Distributions: the normal, the log-normal, and fat tails", vi: "Phân phối: chuẩn, log-chuẩn, và đuôi dày" },
      quiz: [
        {
          q: {
            en: "Why do quants often model the log return as normal rather than the price itself?",
            vi: "Vì sao quant thường mô hình hoá log return là chuẩn thay vì bản thân giá?"
          },
          options: [
            { en: "Prices are always normal; log returns are not.", vi: "Giá luôn chuẩn; log return thì không." },
            { en: "A normal log return keeps the price positive (price = e^{normal}) and makes multi-period returns add up.", vi: "Log return chuẩn giữ cho giá dương (giá = e^{chuẩn}) và làm lợi suất nhiều kỳ cộng dồn được." },
            { en: "It makes no difference which you assume.", vi: "Giả định cái nào cũng như nhau." },
            { en: "Because prices can be negative.", vi: "Vì giá có thể âm." }
          ],
          answer: 1,
          explain: {
            en: "If log returns are normal, the price is log-normal - and e to any real power is positive, so the model never produces a negative price. Normality of prices would allow negatives and would not aggregate correctly over time.",
            vi: "Nếu log return là chuẩn thì giá là log-chuẩn - và e mũ bất kỳ số thực nào đều dương, nên mô hình không bao giờ cho giá âm. Giả định giá chuẩn sẽ cho phép giá âm và không cộng dồn đúng theo thời gian."
          }
        },
        {
          q: {
            en: "A return distribution has excess kurtosis of 6 (a normal has 0). In practice this means:",
            vi: "Một phân phối lợi suất có độ nhọn dư (excess kurtosis) bằng 6 (chuẩn là 0). Trong thực tế điều này nghĩa là:"
          },
          options: [
            { en: "Extreme moves (crashes, spikes) are far more likely than a normal model predicts.", vi: "Các biến động cực đoan (sụp đổ, tăng vọt) khả năng cao hơn nhiều so với mô hình chuẩn dự đoán." },
            { en: "The distribution is perfectly symmetric.", vi: "Phân phối hoàn toàn đối xứng." },
            { en: "Returns are less volatile than normal.", vi: "Lợi suất ít biến động hơn chuẩn." },
            { en: "The mean is very large.", vi: "Trung bình rất lớn." }
          ],
          answer: 0,
          explain: {
            en: "High kurtosis means fat tails: extreme outcomes carry much more probability mass than the bell curve suggests. Assuming normality here systematically underestimates the chance of a large loss - a mistake behind many blow-ups (LTCM, 2008).",
            vi: "Độ nhọn cao nghĩa là đuôi dày: các kết cục cực đoan mang nhiều khối xác suất hơn nhiều so với đường cong chuông gợi ý. Giả định chuẩn ở đây sẽ đánh giá thấp một cách hệ thống khả năng thua lỗ lớn - sai lầm đứng sau nhiều vụ sụp đổ (LTCM, 2008)."
          }
        }
      ]
    },
    {
      id: "l5-covariance-correlation",
      minutes: 13,
      title: { en: "Covariance, correlation, and the covariance matrix", vi: "Hiệp phương sai, tương quan, và ma trận hiệp phương sai" },
      quiz: [
        {
          q: {
            en: "Two assets each have volatility 20%. If their correlation is −1, what is the volatility of an equal-weighted portfolio?",
            vi: "Hai tài sản mỗi cái có biến động 20%. Nếu tương quan của chúng là −1, biến động của danh mục trọng số bằng nhau là bao nhiêu?"
          },
          options: [
            { en: "20% - correlation does not change portfolio risk.", vi: "20% - tương quan không đổi rủi ro danh mục." },
            { en: "0% - perfectly negatively correlated equal positions cancel their risk entirely.", vi: "0% - hai vị thế bằng nhau tương quan âm hoàn hảo triệt tiêu hoàn toàn rủi ro của nhau." },
            { en: "40% - risks add.", vi: "40% - rủi ro cộng lại." },
            { en: "10%.", vi: "10%." }
          ],
          answer: 1,
          explain: {
            en: "σ_p² = ¼(0.2²) + ¼(0.2²) + 2·½·½·(−1)(0.2)(0.2) = 0.01 + 0.01 − 0.02 = 0. Perfect negative correlation lets equal, equally-risky positions hedge each other to zero variance. This cancellation is the mathematical engine of diversification.",
            vi: "σ_p² = ¼(0.2²) + ¼(0.2²) + 2·½·½·(−1)(0.2)(0.2) = 0.01 + 0.01 − 0.02 = 0. Tương quan âm hoàn hảo cho phép hai vị thế bằng nhau, rủi ro như nhau phòng hộ lẫn nhau về phương sai bằng 0. Sự triệt tiêu này là động cơ toán học của đa dạng hoá."
          }
        },
        {
          q: {
            en: "What is the key difference between covariance and correlation?",
            vi: "Khác biệt then chốt giữa hiệp phương sai và tương quan là gì?"
          },
          options: [
            { en: "They are identical.", vi: "Chúng giống hệt nhau." },
            { en: "Correlation is covariance normalized by the two standard deviations, so it is unit-free and always in [−1, 1].", vi: "Tương quan là hiệp phương sai đã chuẩn hoá bằng hai độ lệch chuẩn, nên không có đơn vị và luôn nằm trong [−1, 1]." },
            { en: "Covariance is always between −1 and 1.", vi: "Hiệp phương sai luôn nằm giữa −1 và 1." },
            { en: "Correlation has units of return-squared.", vi: "Tương quan có đơn vị là lợi suất bình phương." }
          ],
          answer: 1,
          explain: {
            en: "ρ = Cov(X,Y) / (σ_X σ_Y). Dividing by the standard deviations strips the units and rescales into [−1, 1], making correlations comparable across asset pairs. Covariance itself depends on the assets' scales.",
            vi: "ρ = Cov(X,Y) / (σ_X σ_Y). Chia cho các độ lệch chuẩn sẽ bỏ đơn vị và co giãn về [−1, 1], khiến các tương quan so sánh được giữa các cặp tài sản. Bản thân hiệp phương sai phụ thuộc vào thang đo của tài sản."
          }
        }
      ]
    },
    {
      id: "l6-estimation",
      minutes: 14,
      title: { en: "Estimation, the sample, and how to be fooled", vi: "Ước lượng, mẫu, và cách bị đánh lừa" },
      quiz: [
        {
          q: {
            en: "You estimate a strategy's mean daily return from 60 days of data and get a t-statistic of 1.2. What is the honest conclusion?",
            vi: "Bạn ước lượng lợi suất ngày trung bình của một chiến lược từ 60 ngày dữ liệu và được t-statistic bằng 1.2. Kết luận trung thực là gì?"
          },
          options: [
            { en: "The edge is proven; deploy capital.", vi: "Lợi thế đã được chứng minh; rót vốn vào." },
            { en: "The result is not statistically distinguishable from zero - the sample is too small and noisy to conclude an edge exists.", vi: "Kết quả không phân biệt được về mặt thống kê so với 0 - mẫu quá nhỏ và nhiễu để kết luận có lợi thế." },
            { en: "The strategy definitely loses money.", vi: "Chiến lược chắc chắn thua lỗ." },
            { en: "A t-stat of 1.2 guarantees significance.", vi: "t-stat bằng 1.2 bảo đảm ý nghĩa thống kê." }
          ],
          answer: 1,
          explain: {
            en: "A t-stat around 1.2 corresponds to a two-sided p-value near 0.23 - far from any conventional significance threshold (|t| ≈ 2). With only 60 noisy days you simply cannot tell the mean apart from zero. Concluding an edge here is how backtests fool people.",
            vi: "t-stat quanh 1.2 tương ứng p-value hai phía gần 0.23 - còn xa mọi ngưỡng ý nghĩa thông thường (|t| ≈ 2). Với chỉ 60 ngày nhiều nhiễu, bạn đơn giản là không thể phân biệt trung bình với 0. Kết luận có lợi thế ở đây chính là cách các backtest đánh lừa người ta."
          }
        },
        {
          q: {
            en: "The standard error of a sample mean shrinks like:",
            vi: "Sai số chuẩn của trung bình mẫu co lại theo:"
          },
          options: [
            { en: "1/n - linearly in the number of observations.", vi: "1/n - tuyến tính theo số quan sát." },
            { en: "1/√n - so cutting the error in half needs four times the data.", vi: "1/√n - nên muốn giảm sai số một nửa cần gấp bốn lần dữ liệu." },
            { en: "It does not depend on n.", vi: "Không phụ thuộc n." },
            { en: "n² - it grows with data.", vi: "n² - tăng theo dữ liệu." }
          ],
          answer: 1,
          explain: {
            en: "SE = σ/√n. Precision improves only with the square root of sample size, so halving uncertainty requires 4× the observations. In finance, where the signal is tiny and data is limited, this is a brutal constraint - it is why estimating expected returns is so much harder than estimating volatility.",
            vi: "SE = σ/√n. Độ chính xác chỉ cải thiện theo căn bậc hai của cỡ mẫu, nên giảm một nửa bất định cần gấp 4 lần quan sát. Trong tài chính, nơi tín hiệu rất nhỏ và dữ liệu hạn chế, đây là ràng buộc khắc nghiệt - đó là lý do ước lượng lợi suất kỳ vọng khó hơn nhiều so với ước lượng biến động."
          }
        }
      ]
    }
  ]
});
