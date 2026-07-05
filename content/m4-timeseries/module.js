/* Module 4 - Financial time series */
QP.registerModule({
  id: "m4-timeseries",
  order: 4,
  accent: "#0891B2",
  title: { en: "Financial time series", vi: "Chuỗi thời gian tài chính" },
  subtitle: {
    en: "Modeling how returns and volatility evolve through time - stationarity, ARMA, the volatility clustering that GARCH captures, and mean reversion.",
    vi: "Mô hình hoá cách lợi suất và biến động tiến triển theo thời gian - tính dừng, ARMA, hiện tượng cụm biến động mà GARCH nắm bắt, và hồi quy về trung bình."
  },
  lessons: [
    {
      id: "l1-stationarity",
      minutes: 14,
      title: { en: "Stationarity, autocorrelation, and the random walk", vi: "Tính dừng, tự tương quan, và bước ngẫu nhiên" },
      quiz: [
        {
          q: {
            en: "Why do quants model returns (differences of log price) rather than the price level directly?",
            vi: "Vì sao quant mô hình hoá lợi suất (hiệu của log giá) thay vì mức giá trực tiếp?"
          },
          options: [
            { en: "Prices are easier to forecast than returns.", vi: "Giá dễ dự báo hơn lợi suất." },
            { en: "The price level is non-stationary (a random walk), while returns are approximately stationary - and stationary series are what our models require.", vi: "Mức giá không dừng (một bước ngẫu nhiên), còn lợi suất thì xấp xỉ dừng - và các mô hình của ta cần chuỗi dừng." },
            { en: "Returns always have a strong predictable trend.", vi: "Lợi suất luôn có xu hướng dự đoán được mạnh." },
            { en: "Prices cannot be measured accurately.", vi: "Giá không thể đo chính xác." }
          ],
          answer: 1,
          explain: {
            en: "A price behaves like a random walk: its mean and variance drift with time, so it is non-stationary and cannot be modeled by tools that assume a stable distribution. Differencing the log price gives returns, which have a roughly constant mean and variance - stationary enough to model. This is why the whole module works in return space.",
            vi: "Giá hành xử như một bước ngẫu nhiên: trung bình và phương sai của nó trôi theo thời gian, nên nó không dừng và không thể mô hình hoá bằng các công cụ giả định phân phối ổn định. Lấy hiệu của log giá cho ra lợi suất, vốn có trung bình và phương sai gần như không đổi - đủ dừng để mô hình hoá. Đó là lý do cả chương này làm việc trong không gian lợi suất."
          }
        },
        {
          q: {
            en: "The autocorrelation function (ACF) of daily equity returns is close to zero at all non-zero lags. What does this suggest?",
            vi: "Hàm tự tương quan (ACF) của lợi suất cổ phiếu theo ngày gần bằng 0 tại mọi độ trễ khác 0. Điều này gợi ý gì?"
          },
          options: [
            { en: "Returns are strongly predictable from their own past.", vi: "Lợi suất dự đoán mạnh được từ quá khứ của chính nó." },
            { en: "The direction of returns is largely unpredictable from past returns - consistent with weak-form market efficiency.", vi: "Hướng của lợi suất phần lớn không dự đoán được từ lợi suất quá khứ - nhất quán với hiệu quả thị trường dạng yếu." },
            { en: "Volatility must also be unpredictable.", vi: "Biến động cũng phải không dự đoán được." },
            { en: "The series is non-stationary.", vi: "Chuỗi này không dừng." }
          ],
          answer: 1,
          explain: {
            en: "Near-zero return autocorrelation means past returns carry little linear information about the sign of the next one - the efficient-market intuition that returns are close to unpredictable. Crucially, this says nothing about volatility: squared returns are strongly autocorrelated (Lesson 3), which is exactly what GARCH exploits.",
            vi: "Tự tương quan lợi suất gần 0 nghĩa là lợi suất quá khứ chứa rất ít thông tin tuyến tính về dấu của lợi suất kế tiếp - trực giác thị trường hiệu quả rằng lợi suất gần như không dự đoán được. Quan trọng là điều này không nói gì về biến động: bình phương lợi suất tự tương quan mạnh (Bài 3), đúng thứ mà GARCH khai thác."
          }
        }
      ]
    },
    {
      id: "l2-ar-ma-arma",
      minutes: 14,
      title: { en: "AR, MA, and ARMA models", vi: "Mô hình AR, MA, và ARMA" },
      quiz: [
        {
          q: {
            en: "In the AR(1) model \\(x_t = \\phi x_{t-1} + \\epsilon_t\\), what condition makes the series stationary and mean-reverting?",
            vi: "Trong mô hình AR(1) \\(x_t = \\phi x_{t-1} + \\epsilon_t\\), điều kiện nào khiến chuỗi dừng và hồi quy về trung bình?"
          },
          options: [
            { en: "\\(\\phi > 1\\) - the series grows explosively.", vi: "\\(\\phi > 1\\) - chuỗi tăng bùng nổ." },
            { en: "\\(|\\phi| < 1\\) - shocks decay geometrically and the series is pulled back toward its mean.", vi: "\\(|\\phi| < 1\\) - các cú sốc suy giảm theo cấp số nhân và chuỗi bị kéo về trung bình." },
            { en: "\\(\\phi = 1\\) - which gives the strongest mean reversion.", vi: "\\(\\phi = 1\\) - cho hồi quy về trung bình mạnh nhất." },
            { en: "\\(\\phi = 0\\) is required.", vi: "Cần \\(\\phi = 0\\)." }
          ],
          answer: 1,
          explain: {
            en: "When \\(|\\phi|<1\\), a shock's influence fades like \\(\\phi^k\\) over \\(k\\) periods, so the process has a finite variance and reverts toward its long-run mean. At \\(\\phi=1\\) it becomes a random walk (non-stationary, no reversion); at \\(\\phi>1\\) it explodes. With \\(0<\\phi<1\\) a high value tends to be followed by a lower one - the mean-reversion pairs trading later relies on.",
            vi: "Khi \\(|\\phi|<1\\), ảnh hưởng của một cú sốc mờ dần theo \\(\\phi^k\\) qua \\(k\\) kỳ, nên quá trình có phương sai hữu hạn và hồi quy về trung bình dài hạn. Tại \\(\\phi=1\\) nó thành bước ngẫu nhiên (không dừng, không hồi quy); tại \\(\\phi>1\\) nó bùng nổ. Với \\(0<\\phi<1\\), một giá trị cao thường được nối tiếp bởi giá trị thấp hơn - chính là hồi quy về trung bình mà giao dịch cặp về sau dựa vào."
          }
        },
        {
          q: {
            en: "How do the ACF and PACF help identify the order of an ARMA model?",
            vi: "ACF và PACF giúp nhận diện bậc của mô hình ARMA như thế nào?"
          },
          options: [
            { en: "A pure MA(q) cuts off in the ACF after lag q; a pure AR(p) cuts off in the PACF after lag p.", vi: "MA(q) thuần cắt trong ACF sau độ trễ q; AR(p) thuần cắt trong PACF sau độ trễ p." },
            { en: "Both ACF and PACF are always flat for any ARMA model.", vi: "Cả ACF và PACF luôn phẳng với mọi mô hình ARMA." },
            { en: "The ACF cuts off for AR and the PACF cuts off for MA.", vi: "ACF cắt cho AR còn PACF cắt cho MA." },
            { en: "Order can only be found by trial and error, never from these plots.", vi: "Bậc chỉ tìm được bằng thử-sai, không bao giờ từ các đồ thị này." }
          ],
          answer: 0,
          explain: {
            en: "The classic Box-Jenkins reading: an MA(q) has an ACF that is zero beyond lag q, while an AR(p) has a PACF that is zero beyond lag p. Mixed ARMA tapers in both, so in practice these plots suggest candidate orders that are then compared with information criteria (AIC/BIC).",
            vi: "Cách đọc Box-Jenkins kinh điển: MA(q) có ACF bằng 0 sau độ trễ q, còn AR(p) có PACF bằng 0 sau độ trễ p. ARMA hỗn hợp suy giảm dần ở cả hai, nên thực tế các đồ thị này gợi ý các bậc ứng viên rồi được so sánh bằng tiêu chí thông tin (AIC/BIC)."
          }
        }
      ]
    },
    {
      id: "l3-arch-garch",
      minutes: 15,
      title: { en: "Volatility clustering: ARCH and GARCH", vi: "Cụm biến động: ARCH và GARCH" },
      quiz: [
        {
          q: {
            en: "In GARCH(1,1), \\(\\sigma^2_t = \\omega + \\alpha \\epsilon^2_{t-1} + \\beta \\sigma^2_{t-1}\\), what does a large \\(\\beta\\) (close to 1) capture?",
            vi: "Trong GARCH(1,1), \\(\\sigma^2_t = \\omega + \\alpha \\epsilon^2_{t-1} + \\beta \\sigma^2_{t-1}\\), \\(\\beta\\) lớn (gần 1) nắm bắt điều gì?"
          },
          options: [
            { en: "The immediate reaction of variance to yesterday's shock.", vi: "Phản ứng tức thời của phương sai với cú sốc hôm qua." },
            { en: "The persistence of volatility - how slowly variance decays back toward its long-run level.", vi: "Tính dai dẳng của biến động - phương sai suy giảm về mức dài hạn chậm ra sao." },
            { en: "The long-run average variance itself.", vi: "Bản thân phương sai trung bình dài hạn." },
            { en: "The mean of the returns.", vi: "Trung bình của lợi suất." }
          ],
          answer: 1,
          explain: {
            en: "\\(\\alpha\\) is the reaction to the latest squared shock; \\(\\beta\\) is the memory of yesterday's variance, so it governs persistence. Equity GARCH fits typically show \\(\\beta\\approx 0.9\\), meaning volatility shocks fade slowly - the clustering seen in Module 2. Their sum \\(\\alpha+\\beta\\) must be below 1 for the variance to be stationary.",
            vi: "\\(\\alpha\\) là phản ứng với cú sốc bình phương mới nhất; \\(\\beta\\) là trí nhớ về phương sai hôm qua, nên nó chi phối tính dai dẳng. Ước lượng GARCH cho cổ phiếu thường cho \\(\\beta\\approx 0.9\\), nghĩa là cú sốc biến động mờ dần chậm - đúng cụm biến động thấy ở Chương 2. Tổng \\(\\alpha+\\beta\\) phải nhỏ hơn 1 để phương sai dừng."
          }
        },
        {
          q: {
            en: "A fitted GARCH(1,1) has \\(\\omega = 0.000002\\), \\(\\alpha = 0.08\\), \\(\\beta = 0.90\\). What is the long-run (unconditional) variance?",
            vi: "Một GARCH(1,1) ước lượng có \\(\\omega = 0.000002\\), \\(\\alpha = 0.08\\), \\(\\beta = 0.90\\). Phương sai dài hạn (vô điều kiện) là bao nhiêu?"
          },
          options: [
            { en: "\\(0.000002\\) - it equals \\(\\omega\\).", vi: "\\(0.000002\\) - bằng \\(\\omega\\)." },
            { en: "\\(\\omega/(1-\\alpha-\\beta) = 0.000002/0.02 = 0.0001\\), a daily vol of about 1%.", vi: "\\(\\omega/(1-\\alpha-\\beta) = 0.000002/0.02 = 0.0001\\), biến động ngày khoảng 1%." },
            { en: "It is infinite because \\(\\alpha+\\beta\\) is large.", vi: "Vô hạn vì \\(\\alpha+\\beta\\) lớn." },
            { en: "\\(0.98\\).", vi: "\\(0.98\\)." }
          ],
          answer: 1,
          explain: {
            en: "The unconditional variance is \\(\\omega/(1-\\alpha-\\beta)\\). Here \\(1-0.08-0.90 = 0.02\\), so it is \\(0.000002/0.02 = 0.0001\\); the square root is 0.01, i.e. a long-run daily volatility near 1% (about 16% annualized). Because \\(\\alpha+\\beta=0.98<1\\) the level is finite and the process is stationary.",
            vi: "Phương sai vô điều kiện là \\(\\omega/(1-\\alpha-\\beta)\\). Ở đây \\(1-0.08-0.90 = 0.02\\), nên bằng \\(0.000002/0.02 = 0.0001\\); căn bậc hai là 0.01, tức biến động ngày dài hạn gần 1% (khoảng 16% quy năm). Vì \\(\\alpha+\\beta=0.98<1\\) nên mức này hữu hạn và quá trình dừng."
          }
        }
      ]
    },
    {
      id: "l4-ewma-forecasting",
      minutes: 12,
      title: { en: "EWMA and forecasting volatility", vi: "EWMA và dự báo biến động" },
      quiz: [
        {
          q: {
            en: "The RiskMetrics EWMA variance is \\(\\sigma^2_t = (1-\\lambda)\\epsilon^2_{t-1} + \\lambda \\sigma^2_{t-1}\\) with \\(\\lambda \\approx 0.94\\). How does it relate to GARCH(1,1)?",
            vi: "Phương sai EWMA của RiskMetrics là \\(\\sigma^2_t = (1-\\lambda)\\epsilon^2_{t-1} + \\lambda \\sigma^2_{t-1}\\) với \\(\\lambda \\approx 0.94\\). Nó liên hệ với GARCH(1,1) thế nào?"
          },
          options: [
            { en: "It is unrelated to GARCH.", vi: "Nó không liên quan tới GARCH." },
            { en: "It is a restricted GARCH(1,1) with \\(\\omega=0\\), \\(\\alpha=1-\\lambda\\), \\(\\beta=\\lambda\\), so \\(\\alpha+\\beta=1\\) and there is no mean reversion.", vi: "Nó là GARCH(1,1) bị ràng buộc với \\(\\omega=0\\), \\(\\alpha=1-\\lambda\\), \\(\\beta=\\lambda\\), nên \\(\\alpha+\\beta=1\\) và không có hồi quy về trung bình." },
            { en: "It has a higher long-run variance than any GARCH model.", vi: "Nó có phương sai dài hạn cao hơn mọi mô hình GARCH." },
            { en: "It weights all past observations equally.", vi: "Nó gán trọng số bằng nhau cho mọi quan sát quá khứ." }
          ],
          answer: 1,
          explain: {
            en: "EWMA is exactly GARCH(1,1) with \\(\\omega=0\\) and \\(\\alpha+\\beta=1\\) (an 'integrated' GARCH). Because the weights sum to one with no constant term, it has no fixed long-run variance to revert to - the forecast just persists at the current level. That is simpler to run but ignores the mean reversion that full GARCH captures.",
            vi: "EWMA đúng là GARCH(1,1) với \\(\\omega=0\\) và \\(\\alpha+\\beta=1\\) (GARCH 'tích hợp'). Vì trọng số cộng lại bằng một và không có hằng số, nó không có phương sai dài hạn cố định để hồi quy về - dự báo cứ giữ nguyên ở mức hiện tại. Điều này đơn giản hơn khi chạy nhưng bỏ qua hồi quy về trung bình mà GARCH đầy đủ nắm bắt."
          }
        },
        {
          q: {
            en: "Compared with a simple rolling window (equal-weighted) variance, what is EWMA's main advantage?",
            vi: "So với phương sai cửa sổ trượt đơn giản (trọng số bằng nhau), lợi thế chính của EWMA là gì?"
          },
          options: [
            { en: "It uses less data in total.", vi: "Nó dùng ít dữ liệu tổng cộng hơn." },
            { en: "It weights recent observations more, so it responds faster to changes in volatility and avoids the 'ghost' plateau when a big move drops out of the window.", vi: "Nó gán trọng số cao hơn cho quan sát gần đây, nên phản ứng nhanh hơn với thay đổi biến động và tránh 'bóng ma' cao nguyên khi một biến động lớn rơi khỏi cửa sổ." },
            { en: "It is always more accurate for every asset.", vi: "Nó luôn chính xác hơn cho mọi tài sản." },
            { en: "It requires no parameters at all.", vi: "Nó hoàn toàn không cần tham số nào." }
          ],
          answer: 1,
          explain: {
            en: "An equal-weighted window gives a large old shock the same weight as yesterday's, then drops it abruptly when it exits the window - creating a spurious step down (the 'ghost feature'). EWMA's geometrically decaying weights fade old shocks smoothly and react faster to new ones, at the cost of a single decay parameter \\(\\lambda\\).",
            vi: "Cửa sổ trọng số bằng nhau gán cho một cú sốc cũ cùng trọng số như hôm qua, rồi bỏ nó đột ngột khi nó ra khỏi cửa sổ - tạo bậc giảm giả ('bóng ma'). Trọng số suy giảm cấp số nhân của EWMA làm mờ cú sốc cũ mượt mà và phản ứng nhanh hơn với cú sốc mới, đổi lại chỉ cần một tham số suy giảm \\(\\lambda\\)."
          }
        }
      ]
    },
    {
      id: "l5-cointegration",
      minutes: 14,
      title: { en: "Cointegration, mean reversion, and pairs trading", vi: "Đồng tích hợp, hồi quy về trung bình, và giao dịch cặp" },
      quiz: [
        {
          q: {
            en: "What is cointegration between two non-stationary price series?",
            vi: "Đồng tích hợp giữa hai chuỗi giá không dừng là gì?"
          },
          options: [
            { en: "The two series always move by the same amount each day.", vi: "Hai chuỗi luôn di chuyển cùng một lượng mỗi ngày." },
            { en: "Both series are individually non-stationary, but a linear combination of them (the spread) is stationary and mean-reverting.", vi: "Cả hai chuỗi riêng lẻ đều không dừng, nhưng một tổ hợp tuyến tính của chúng (spread) lại dừng và hồi quy về trung bình." },
            { en: "The two series have identical volatility.", vi: "Hai chuỗi có biến động giống hệt nhau." },
            { en: "The correlation of their returns is exactly 1.", vi: "Tương quan lợi suất của chúng đúng bằng 1." }
          ],
          answer: 1,
          explain: {
            en: "Cointegration is a long-run equilibrium: each price wanders as a random walk, but they wander together so that a particular combination \\(y_t - \\gamma x_t\\) is stationary. That stationary spread is what a pairs trade bets on reverting - a stronger, more durable relationship than mere correlation, which measures only co-movement of returns.",
            vi: "Đồng tích hợp là một cân bằng dài hạn: mỗi giá lang thang như bước ngẫu nhiên, nhưng chúng lang thang cùng nhau sao cho một tổ hợp cụ thể \\(y_t - \\gamma x_t\\) là dừng. Chính spread dừng đó là thứ giao dịch cặp đặt cược sẽ hồi quy - một quan hệ mạnh và bền hơn tương quan đơn thuần, vốn chỉ đo sự đồng biến của lợi suất."
          }
        },
        {
          q: {
            en: "A pairs trade computes the spread's z-score. A z-score of +2.5 typically signals:",
            vi: "Một giao dịch cặp tính z-score của spread. Z-score +2.5 thường báo hiệu:"
          },
          options: [
            { en: "Buy the spread aggressively; it will keep rising.", vi: "Mua spread mạnh tay; nó sẽ tiếp tục tăng." },
            { en: "The spread is unusually high relative to its mean, so short it (short the rich leg, long the cheap leg) expecting reversion.", vi: "Spread cao bất thường so với trung bình, nên bán khống nó (bán chân đắt, mua chân rẻ) kỳ vọng hồi quy." },
            { en: "Do nothing; z-scores carry no information.", vi: "Không làm gì; z-score không mang thông tin." },
            { en: "Close all positions immediately at a loss.", vi: "Đóng mọi vị thế ngay lập tức chịu lỗ." }
          ],
          answer: 1,
          explain: {
            en: "The z-score measures how many standard deviations the spread sits from its mean. A high positive z-score means the spread is stretched; if the pair is genuinely cointegrated it should revert, so you short the spread and profit as it falls back toward zero. The standing risk is that the cointegration relationship breaks (a merger, a regime change), and the spread never returns.",
            vi: "Z-score đo spread cách trung bình bao nhiêu độ lệch chuẩn. Z-score dương cao nghĩa là spread đang bị kéo căng; nếu cặp thực sự đồng tích hợp thì nó sẽ hồi quy, nên bạn bán khống spread và lời khi nó rơi về 0. Rủi ro thường trực là quan hệ đồng tích hợp bị phá vỡ (sáp nhập, đổi chế độ), và spread không bao giờ quay lại."
          }
        }
      ]
    }
  ]
});
