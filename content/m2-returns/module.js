/* Module 2 - Returns, risk & distributions */
QP.registerModule({
  id: "m2-returns",
  order: 2,
  accent: "#2563EB",
  title: { en: "Returns, risk & distributions", vi: "Lợi suất, rủi ro & phân phối" },
  subtitle: {
    en: "How markets actually behave - measuring volatility, the stylized facts of returns, higher moments, and risk-adjusted performance.",
    vi: "Thị trường thực sự hành xử ra sao - đo biến động, các đặc tính điển hình của lợi suất, các mô-men bậc cao, và hiệu suất điều chỉnh rủi ro."
  },
  lessons: [
    {
      id: "l1-volatility",
      minutes: 14,
      title: { en: "Volatility: measuring and scaling risk", vi: "Biến động: đo và co giãn rủi ro" },
      quiz: [
        {
          q: {
            en: "Daily volatility of a stock is 1.5%. Under the standard iid assumption, what is the annualized volatility (252 trading days)?",
            vi: "Biến động ngày của một cổ phiếu là 1.5%. Theo giả định iid tiêu chuẩn, biến động quy đổi ra năm (252 ngày giao dịch) là bao nhiêu?"
          },
          options: [
            { en: "About 3.78% - multiply by 252 then... no.", vi: "Khoảng 3.78% - nhân với 252 rồi... không phải." },
            { en: "About 23.8% - multiply by the square root of 252.", vi: "Khoảng 23.8% - nhân với căn bậc hai của 252." },
            { en: "About 378% - multiply by 252.", vi: "Khoảng 378% - nhân với 252." },
            { en: "1.5% - volatility does not scale with time.", vi: "1.5% - biến động không co giãn theo thời gian." }
          ],
          answer: 1,
          explain: {
            en: "Variance adds over time for iid returns, so variance scales linearly (T times) but volatility, its square root, scales with the square root of time. Thus 0.015 x sqrt(252) ~ 0.015 x 15.87 ~ 0.238, about 23.8% per year. Multiplying volatility by 252 (not its root) is a classic and costly error.",
            vi: "Với lợi suất iid, phương sai cộng theo thời gian nên phương sai co giãn tuyến tính (gấp T lần), còn biến động - căn bậc hai của phương sai - co giãn theo căn bậc hai của thời gian. Vậy 0.015 x sqrt(252) ~ 0.015 x 15.87 ~ 0.238, tức chừng 23.8% một năm. Nhân biến động với 252 (thay vì căn của nó) là lỗi kinh điển và tốn kém."
          }
        },
        {
          q: {
            en: "Why does variance add over horizons but simple returns do not?",
            vi: "Vì sao phương sai cộng được theo chân trời thời gian nhưng lợi suất đơn thì không?"
          },
          options: [
            { en: "Because variance is always larger than the mean.", vi: "Vì phương sai luôn lớn hơn trung bình." },
            { en: "Because for iid increments the variance of a sum is the sum of variances, while multi-period simple returns compound multiplicatively.", vi: "Vì với các gia số iid, phương sai của một tổng là tổng các phương sai, trong khi lợi suất đơn nhiều kỳ gộp lãi theo phép nhân." },
            { en: "Because volatility is measured in percent.", vi: "Vì biến động được đo bằng phần trăm." },
            { en: "It is a market convention with no mathematical basis.", vi: "Đó là quy ước thị trường không có cơ sở toán học." }
          ],
          answer: 1,
          explain: {
            en: "The multi-period log return is a sum of independent daily log returns, and Var of a sum of independent terms is the sum of the variances (cross terms vanish). Simple returns instead multiply: (1+R1)(1+R2)..., which does not turn addition of variances into a clean rule. This is why volatility work is done on log returns.",
            vi: "Log return nhiều kỳ là tổng các log return ngày độc lập, và phương sai của một tổng các số hạng độc lập bằng tổng các phương sai (các số hạng chéo triệt tiêu). Lợi suất đơn thì nhân với nhau: (1+R1)(1+R2)..., không cho ra quy tắc cộng phương sai gọn gàng. Đó là lý do công việc về biến động được làm trên log return."
          }
        }
      ]
    },
    {
      id: "l2-stylized-facts",
      minutes: 13,
      title: { en: "The stylized facts of returns", vi: "Các đặc tính điển hình của lợi suất" },
      quiz: [
        {
          q: {
            en: "Return autocorrelation is near zero, yet the autocorrelation of squared returns is strongly positive and slowly decaying. What does this pair of facts describe?",
            vi: "Tự tương quan của lợi suất gần bằng 0, nhưng tự tương quan của lợi suất bình phương lại dương mạnh và suy giảm chậm. Cặp đặc điểm này mô tả điều gì?"
          },
          options: [
            { en: "That returns are perfectly predictable.", vi: "Rằng lợi suất hoàn toàn dự đoán được." },
            { en: "Volatility clustering: the sign of returns is unpredictable, but the size of returns is persistent - big moves cluster together.", vi: "Sự tụ cụm biến động: dấu của lợi suất không dự đoán được, nhưng độ lớn của lợi suất thì dai dẳng - các biến động lớn tụ lại với nhau." },
            { en: "That the market is perfectly efficient at all horizons.", vi: "Rằng thị trường hiệu quả hoàn hảo ở mọi chân trời." },
            { en: "That returns have zero variance.", vi: "Rằng lợi suất có phương sai bằng 0." }
          ],
          answer: 1,
          explain: {
            en: "Near-zero return autocorrelation means direction is hard to forecast (weak-form efficiency). But volatility itself is highly persistent: today's magnitude predicts tomorrow's magnitude, so squared/absolute returns are autocorrelated. This is volatility clustering, and it motivates the GARCH models of Module 4.",
            vi: "Tự tương quan lợi suất gần 0 nghĩa là hướng đi khó dự báo (hiệu quả dạng yếu). Nhưng bản thân biến động lại rất dai dẳng: độ lớn hôm nay dự báo độ lớn ngày mai, nên lợi suất bình phương/tuyệt đối có tự tương quan. Đó là sự tụ cụm biến động, và nó thúc đẩy các mô hình GARCH ở Chương 4."
          }
        },
        {
          q: {
            en: "As you aggregate returns from daily to monthly to annual, their distribution looks progressively more normal. This stylized fact is called:",
            vi: "Khi gộp lợi suất từ ngày sang tháng sang năm, phân phối của chúng trông ngày càng chuẩn hơn. Đặc tính điển hình này được gọi là:"
          },
          options: [
            { en: "Volatility clustering.", vi: "Sự tụ cụm biến động." },
            { en: "Aggregational Gaussianity.", vi: "Tính Gauss theo gộp (aggregational Gaussianity)." },
            { en: "The leverage effect.", vi: "Hiệu ứng đòn bẩy." },
            { en: "Mean reversion.", vi: "Hồi quy về trung bình." }
          ],
          answer: 1,
          explain: {
            en: "Aggregational Gaussianity: high-frequency returns are sharply fat-tailed, but as you sum many of them the distribution tends toward normal (a central-limit-like effect, tempered by dependence). This is why the normal assumption is far more defensible for monthly/annual data than for daily or intraday data.",
            vi: "Tính Gauss theo gộp: lợi suất tần suất cao có đuôi rất dày, nhưng khi cộng nhiều lợi suất lại, phân phối tiến về chuẩn (một hiệu ứng kiểu giới hạn trung tâm, bị điều tiết bởi sự phụ thuộc). Đó là lý do giả định chuẩn bảo vệ được cho dữ liệu tháng/năm tốt hơn nhiều so với dữ liệu ngày hay trong ngày."
          }
        }
      ]
    },
    {
      id: "l3-moments",
      minutes: 13,
      title: { en: "Skewness, kurtosis, and downside risk", vi: "Độ lệch, độ nhọn, và rủi ro phía dưới" },
      quiz: [
        {
          q: {
            en: "A return distribution has negative skew. What does an investor most need to worry about?",
            vi: "Một phân phối lợi suất có độ lệch âm. Nhà đầu tư cần lo lắng nhất về điều gì?"
          },
          options: [
            { en: "Frequent large gains and rare small losses.", vi: "Lãi lớn thường xuyên và lỗ nhỏ hiếm gặp." },
            { en: "The distribution is symmetric, so nothing.", vi: "Phân phối đối xứng, nên không có gì." },
            { en: "A long left tail: occasional large losses offset by frequent small gains.", vi: "Đuôi trái dài: những khoản lỗ lớn thi thoảng xảy ra, bù lại bằng những khoản lãi nhỏ thường xuyên." },
            { en: "That the mean return is guaranteed negative.", vi: "Rằng lợi suất trung bình chắc chắn âm." }
          ],
          answer: 2,
          explain: {
            en: "Negative skew means the left tail is longer: many small positive returns punctuated by rare, severe drawdowns. Most risky assets and short-volatility strategies look great until the fat left tail arrives. Variance alone treats up and down moves symmetrically and hides this asymmetry.",
            vi: "Độ lệch âm nghĩa là đuôi trái dài hơn: nhiều lợi suất dương nhỏ xen kẽ những đợt sụt giảm hiếm nhưng nặng. Đa số tài sản rủi ro và chiến lược bán biến động trông rất đẹp cho đến khi đuôi trái dày ập đến. Chỉ dùng phương sai sẽ đối xử với biến động lên và xuống như nhau và che giấu bất đối xứng này."
          }
        },
        {
          q: {
            en: "Why is semivariance (downside deviation) sometimes preferred over variance as a risk measure?",
            vi: "Vì sao bán phương sai (độ lệch phía dưới) đôi khi được ưa dùng hơn phương sai làm thước đo rủi ro?"
          },
          options: [
            { en: "It is easier to compute than variance.", vi: "Nó dễ tính hơn phương sai." },
            { en: "It penalizes only returns below a target, matching the intuition that upside volatility is not really 'risk'.", vi: "Nó chỉ phạt các lợi suất dưới một mức mục tiêu, khớp với trực giác rằng biến động phía trên không thực sự là 'rủi ro'." },
            { en: "It always equals half the variance.", vi: "Nó luôn bằng một nửa phương sai." },
            { en: "It ignores the mean entirely.", vi: "Nó bỏ qua hoàn toàn giá trị trung bình." }
          ],
          answer: 1,
          explain: {
            en: "Variance punishes big upside moves as much as big downside moves, which no investor actually minds on the upside. Semivariance averages only the squared shortfalls below a target (often the mean or zero), isolating the losses that hurt. For symmetric distributions it is about half the variance; for skewed ones it differs meaningfully.",
            vi: "Phương sai phạt các cú tăng mạnh ngang với các cú giảm mạnh, dù chẳng nhà đầu tư nào phiền lòng với phía tăng. Bán phương sai chỉ lấy trung bình các phần hụt bình phương dưới một mức mục tiêu (thường là trung bình hoặc 0), tách riêng những khoản lỗ gây đau. Với phân phối đối xứng nó xấp xỉ một nửa phương sai; với phân phối lệch thì khác biệt đáng kể."
          }
        }
      ]
    },
    {
      id: "l4-sharpe",
      minutes: 13,
      title: { en: "Risk-adjusted performance: Sharpe and friends", vi: "Hiệu suất điều chỉnh rủi ro: Sharpe và cộng sự" },
      quiz: [
        {
          q: {
            en: "A strategy has a daily Sharpe ratio of 0.08. Under the iid assumption, roughly what is its annualized Sharpe (252 days)?",
            vi: "Một chiến lược có Sharpe ngày là 0.08. Theo giả định iid, Sharpe quy đổi ra năm (252 ngày) xấp xỉ bao nhiêu?"
          },
          options: [
            { en: "About 20.2 - multiply by 252.", vi: "Khoảng 20.2 - nhân với 252." },
            { en: "About 1.27 - multiply by the square root of 252.", vi: "Khoảng 1.27 - nhân với căn bậc hai của 252." },
            { en: "Still 0.08 - the Sharpe does not scale.", vi: "Vẫn 0.08 - Sharpe không co giãn." },
            { en: "About 0.005 - divide by the square root of 252.", vi: "Khoảng 0.005 - chia cho căn bậc hai của 252." }
          ],
          answer: 1,
          explain: {
            en: "The mean scales with T while volatility scales with sqrt(T), so the Sharpe ratio (mean over volatility) scales with T/sqrt(T) = sqrt(T). Thus 0.08 x sqrt(252) ~ 0.08 x 15.87 ~ 1.27. This sqrt(252) scaling assumes iid returns with no autocorrelation - a caveat that matters for slow strategies.",
            vi: "Trung bình co giãn theo T còn biến động theo sqrt(T), nên Sharpe (trung bình chia biến động) co giãn theo T/sqrt(T) = sqrt(T). Vậy 0.08 x sqrt(252) ~ 0.08 x 15.87 ~ 1.27. Cách co giãn sqrt(252) này giả định lợi suất iid không tự tương quan - một lưu ý quan trọng với các chiến lược chậm."
          }
        },
        {
          q: {
            en: "How does the Sortino ratio differ from the Sharpe ratio?",
            vi: "Sortino khác Sharpe ở điểm nào?"
          },
          options: [
            { en: "It uses the risk-free rate in the numerator twice.", vi: "Nó dùng lãi suất phi rủi ro hai lần ở tử số." },
            { en: "It replaces total volatility in the denominator with downside deviation, so upside volatility does not penalize the score.", vi: "Nó thay biến động tổng ở mẫu số bằng độ lệch phía dưới, nên biến động phía trên không làm giảm điểm số." },
            { en: "It ignores the risk-free rate entirely.", vi: "Nó bỏ qua hoàn toàn lãi suất phi rủi ro." },
            { en: "It is the Sharpe ratio multiplied by beta.", vi: "Nó là Sharpe nhân với beta." }
          ],
          answer: 1,
          explain: {
            en: "Sortino keeps the same excess-return numerator but divides by downside deviation instead of total standard deviation. It rewards strategies whose volatility is mostly on the upside and is fairer to positively skewed, convex payoffs that a plain Sharpe would unfairly punish.",
            vi: "Sortino giữ nguyên tử số lợi suất vượt trội nhưng chia cho độ lệch phía dưới thay vì độ lệch chuẩn tổng. Nó tưởng thưởng cho các chiến lược có biến động chủ yếu ở phía trên và công bằng hơn với các khoản chi trả lệch dương, lồi - những thứ mà Sharpe thuần sẽ phạt oan."
          }
        }
      ]
    },
    {
      id: "l5-drawdown",
      minutes: 12,
      title: { en: "Drawdown and the path of returns", vi: "Sụt giảm (drawdown) và đường đi của lợi suất" },
      quiz: [
        {
          q: {
            en: "Two strategies have identical mean and volatility. Can their maximum drawdowns differ substantially?",
            vi: "Hai chiến lược có cùng trung bình và biến động. Sụt giảm tối đa của chúng có thể khác nhau đáng kể không?"
          },
          options: [
            { en: "No - equal mean and volatility force equal drawdowns.", vi: "Không - cùng trung bình và biến động buộc sụt giảm phải bằng nhau." },
            { en: "Yes - drawdown depends on the ordering and clustering of returns (the path), which mean and volatility do not capture.", vi: "Có - sụt giảm phụ thuộc vào trình tự và sự tụ cụm của lợi suất (đường đi), điều mà trung bình và biến động không nắm bắt." },
            { en: "Only if their Sharpe ratios differ.", vi: "Chỉ khi Sharpe của chúng khác nhau." },
            { en: "Only if one uses leverage.", vi: "Chỉ khi một cái dùng đòn bẩy." }
          ],
          answer: 1,
          explain: {
            en: "Mean and volatility are order-independent summaries; drawdown is intrinsically path-dependent. The same set of returns arranged so the losses cluster produces a far deeper trough than if the losses are scattered. This is why two strategies with the same summary statistics can have very different survivability.",
            vi: "Trung bình và biến động là các tóm tắt không phụ thuộc thứ tự; sụt giảm về bản chất phụ thuộc đường đi. Cùng một tập lợi suất nhưng sắp cho các khoản lỗ tụ lại sẽ tạo đáy sâu hơn nhiều so với khi các khoản lỗ rải rác. Đó là lý do hai chiến lược cùng thống kê tóm tắt có thể có khả năng sống sót rất khác nhau."
          }
        },
        {
          q: {
            en: "The Calmar ratio is defined as:",
            vi: "Tỷ số Calmar được định nghĩa là:"
          },
          options: [
            { en: "Volatility divided by maximum drawdown.", vi: "Biến động chia cho sụt giảm tối đa." },
            { en: "Annualized return divided by the maximum drawdown (in absolute value).", vi: "Lợi suất năm chia cho sụt giảm tối đa (giá trị tuyệt đối)." },
            { en: "Maximum drawdown divided by time under water.", vi: "Sụt giảm tối đa chia cho thời gian dưới mặt nước." },
            { en: "Excess return divided by tracking error.", vi: "Lợi suất vượt trội chia cho sai số bám (tracking error)." }
          ],
          answer: 1,
          explain: {
            en: "Calmar = annualized return / |maximum drawdown|. It measures reward per unit of worst-case peak-to-trough pain, which is closer to what a capital allocator actually fears than volatility. A strategy returning 10% a year with a 40% max drawdown has a weak Calmar of 0.25.",
            vi: "Calmar = lợi suất năm / |sụt giảm tối đa|. Nó đo phần thưởng trên mỗi đơn vị đau đớn đỉnh-tới-đáy tệ nhất, gần với thứ mà người phân bổ vốn thực sự sợ hơn là biến động. Một chiến lược lãi 10% một năm với sụt giảm tối đa 40% có Calmar yếu là 0.25."
          }
        }
      ]
    }
  ]
});
