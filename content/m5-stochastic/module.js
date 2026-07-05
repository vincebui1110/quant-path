/* Module 5 - Stochastic calculus */
QP.registerModule({
  id: "m5-stochastic",
  order: 5,
  accent: "#C2410C",
  title: { en: "Stochastic calculus", vi: "Giải tích ngẫu nhiên" },
  subtitle: {
    en: "The mathematics of prices in continuous time - Brownian motion, geometric Brownian motion, Ito's lemma, SDEs, and the risk-neutral measure that makes pricing work.",
    vi: "Toán học của giá trong thời gian liên tục - chuyển động Brown, chuyển động Brown hình học, bổ đề Ito, các phương trình vi phân ngẫu nhiên, và độ đo trung hoà rủi ro giúp việc định giá vận hành."
  },
  lessons: [
    {
      id: "l1-brownian",
      minutes: 14,
      title: { en: "Brownian motion", vi: "Chuyển động Brown" },
      quiz: [
        {
          q: {
            en: "Over a small time step \\(dt\\), the standard deviation of a Brownian increment \\(dW\\) is proportional to:",
            vi: "Trên một bước thời gian nhỏ \\(dt\\), độ lệch chuẩn của số gia Brown \\(dW\\) tỉ lệ với:"
          },
          options: [
            { en: "\\(dt\\) - it scales linearly with time.", vi: "\\(dt\\) - co giãn tuyến tính theo thời gian." },
            { en: "\\(\\sqrt{dt}\\) - the root-time law, so variance is \\(dt\\) but the typical size is \\(\\sqrt{dt}\\).", vi: "\\(\\sqrt{dt}\\) - quy luật căn-thời-gian, nên phương sai là \\(dt\\) nhưng độ lớn điển hình là \\(\\sqrt{dt}\\)." },
            { en: "\\(dt^2\\) - it shrinks faster than time.", vi: "\\(dt^2\\) - co lại nhanh hơn thời gian." },
            { en: "It is constant and does not depend on \\(dt\\).", vi: "Là hằng số và không phụ thuộc \\(dt\\)." }
          ],
          answer: 1,
          explain: {
            en: "By definition \\(W_t - W_s \\sim \\mathcal{N}(0, t-s)\\), so an increment over \\(dt\\) has variance \\(dt\\) and standard deviation \\(\\sqrt{dt}\\). This root-time scaling is the same law that makes volatility scale with \\(\\sqrt{T}\\) - and because \\(\\sqrt{dt}\\) dominates \\(dt\\) for small \\(dt\\), the path wiggles far too violently to have a derivative.",
            vi: "Theo định nghĩa \\(W_t - W_s \\sim \\mathcal{N}(0, t-s)\\), nên số gia trên \\(dt\\) có phương sai \\(dt\\) và độ lệch chuẩn \\(\\sqrt{dt}\\). Quy luật căn-thời-gian này chính là thứ khiến biến động co giãn theo \\(\\sqrt{T}\\) - và vì \\(\\sqrt{dt}\\) trội hơn \\(dt\\) khi \\(dt\\) nhỏ, đường đi rung lắc quá dữ dội để có đạo hàm."
          }
        },
        {
          q: {
            en: "The heuristic \\((dW)^2 = dt\\) says that:",
            vi: "Kinh nghiệm \\((dW)^2 = dt\\) nói rằng:"
          },
          options: [
            { en: "The square of a random increment is itself random and negligible.", vi: "Bình phương của một số gia ngẫu nhiên cũng ngẫu nhiên và không đáng kể." },
            { en: "The accumulated squared increments (quadratic variation) grow deterministically like \\(t\\), unlike ordinary smooth paths where they vanish.", vi: "Tổng tích luỹ các số gia bình phương (biến phân bậc hai) tăng một cách tất định như \\(t\\), khác với đường trơn thông thường nơi chúng triệt tiêu." },
            { en: "Brownian motion is differentiable.", vi: "Chuyển động Brown khả vi." },
            { en: "\\(dt\\) can be ignored in all calculations.", vi: "Có thể bỏ qua \\(dt\\) trong mọi tính toán." }
          ],
          answer: 1,
          explain: {
            en: "For a smooth function, summed squared increments go to zero. For Brownian motion they sum to \\(t\\) - the quadratic variation is non-zero and equal to elapsed time. Written per step, \\((dW)^2 \\to dt\\). This single fact is the engine behind the extra term in Ito's lemma.",
            vi: "Với một hàm trơn, tổng các số gia bình phương tiến về 0. Với chuyển động Brown chúng cộng lại thành \\(t\\) - biến phân bậc hai khác 0 và bằng thời gian đã trôi. Viết theo mỗi bước, \\((dW)^2 \\to dt\\). Một sự thật này chính là động cơ đứng sau số hạng phụ trong bổ đề Ito."
          }
        }
      ]
    },
    {
      id: "l2-gbm",
      minutes: 15,
      title: { en: "Geometric Brownian motion: the price model", vi: "Chuyển động Brown hình học: mô hình giá" },
      quiz: [
        {
          q: {
            en: "In geometric Brownian motion, why is the noise term written \\(\\sigma S\\, dW\\) rather than \\(\\sigma\\, dW\\)?",
            vi: "Trong chuyển động Brown hình học, vì sao số hạng nhiễu được viết \\(\\sigma S\\, dW\\) chứ không phải \\(\\sigma\\, dW\\)?"
          },
          options: [
            { en: "To make the algebra simpler.", vi: "Để đại số đơn giản hơn." },
            { en: "Because returns, not absolute price levels, are driven by noise - a $10 shock means more to a $20 stock than a $2000 one, and \\(\\sigma S\\) makes shocks proportional to price.", vi: "Vì lợi suất, không phải mức giá tuyệt đối, mới bị chi phối bởi nhiễu - một cú sốc $10 có ý nghĩa với cổ phiếu $20 hơn cổ phiếu $2000, và \\(\\sigma S\\) làm cú sốc tỉ lệ với giá." },
            { en: "So that the price can go negative.", vi: "Để giá có thể âm." },
            { en: "Because \\(\\sigma\\) is always equal to \\(S\\).", vi: "Vì \\(\\sigma\\) luôn bằng \\(S\\)." }
          ],
          answer: 1,
          explain: {
            en: "Dividing the SDE by \\(S\\) gives \\(dS/S = \\mu\\,dt + \\sigma\\,dW\\): the relative change, i.e. the return, has constant drift and volatility. Multiplying by \\(S\\) makes both the drift and shock proportional to the current level, which also guarantees the price stays positive.",
            vi: "Chia SDE cho \\(S\\) cho \\(dS/S = \\mu\\,dt + \\sigma\\,dW\\): thay đổi tương đối, tức lợi suất, có drift và biến động hằng số. Nhân với \\(S\\) làm cả drift lẫn cú sốc tỉ lệ với mức giá hiện tại, đồng thời bảo đảm giá luôn dương."
          }
        },
        {
          q: {
            en: "The solution to GBM is \\(S_t = S_0 \\exp((\\mu - \\tfrac{1}{2}\\sigma^2)t + \\sigma W_t)\\). Why does \\(\\mathbb{E}[S_t] = S_0 e^{\\mu t}\\) even though the exponent's drift is \\(\\mu - \\tfrac{1}{2}\\sigma^2\\)?",
            vi: "Nghiệm của GBM là \\(S_t = S_0 \\exp((\\mu - \\tfrac{1}{2}\\sigma^2)t + \\sigma W_t)\\). Vì sao \\(\\mathbb{E}[S_t] = S_0 e^{\\mu t}\\) dù drift trong số mũ là \\(\\mu - \\tfrac{1}{2}\\sigma^2\\)?"
          },
          options: [
            { en: "The \\(-\\tfrac{1}{2}\\sigma^2\\) is a typo and should be ignored.", vi: "Số hạng \\(-\\tfrac{1}{2}\\sigma^2\\) là lỗi và nên bỏ qua." },
            { en: "Taking the expectation of the log-normal adds back \\(\\tfrac{1}{2}\\sigma^2 t\\) from the variance of \\(\\sigma W_t\\), exactly cancelling the Ito correction, so the mean grows at \\(\\mu\\) while the median grows at \\(\\mu - \\tfrac{1}{2}\\sigma^2\\).", vi: "Lấy kỳ vọng của log-chuẩn cộng lại \\(\\tfrac{1}{2}\\sigma^2 t\\) từ phương sai của \\(\\sigma W_t\\), triệt tiêu đúng bằng hiệu chỉnh Ito, nên trung bình tăng theo \\(\\mu\\) còn trung vị tăng theo \\(\\mu - \\tfrac{1}{2}\\sigma^2\\)." },
            { en: "Because \\(W_t\\) has non-zero mean.", vi: "Vì \\(W_t\\) có trung bình khác 0." },
            { en: "The mean and median of a log-normal are always equal.", vi: "Trung bình và trung vị của log-chuẩn luôn bằng nhau." }
          ],
          answer: 1,
          explain: {
            en: "For a normal \\(Y \\sim \\mathcal{N}(m, s^2)\\), \\(\\mathbb{E}[e^Y] = e^{m + s^2/2}\\). Here \\(m = (\\mu - \\tfrac{1}{2}\\sigma^2)t\\) and \\(s^2 = \\sigma^2 t\\), so the \\(+\\tfrac{1}{2}\\sigma^2 t\\) restores \\(e^{\\mu t}\\). The Ito correction lowers the median (the typical path) below the mean; volatility drag is real even when expected value is not affected.",
            vi: "Với biến chuẩn \\(Y \\sim \\mathcal{N}(m, s^2)\\), \\(\\mathbb{E}[e^Y] = e^{m + s^2/2}\\). Ở đây \\(m = (\\mu - \\tfrac{1}{2}\\sigma^2)t\\) và \\(s^2 = \\sigma^2 t\\), nên số hạng \\(+\\tfrac{1}{2}\\sigma^2 t\\) khôi phục \\(e^{\\mu t}\\). Hiệu chỉnh Ito kéo trung vị (đường đi điển hình) xuống dưới trung bình; lực cản biến động là có thật ngay cả khi giá trị kỳ vọng không đổi."
          }
        }
      ]
    },
    {
      id: "l3-ito",
      minutes: 16,
      title: { en: "Ito's lemma", vi: "Bổ đề Ito" },
      quiz: [
        {
          q: {
            en: "Ito's lemma adds a term absent from the ordinary chain rule. Where does the extra \\(\\tfrac{1}{2} b^2 f_{SS}\\, dt\\) come from?",
            vi: "Bổ đề Ito thêm một số hạng không có trong quy tắc dây chuyền thông thường. Số hạng phụ \\(\\tfrac{1}{2} b^2 f_{SS}\\, dt\\) đến từ đâu?"
          },
          options: [
            { en: "From the drift term \\(a\\, dt\\).", vi: "Từ số hạng drift \\(a\\, dt\\)." },
            { en: "From the second-order Taylor term \\(\\tfrac{1}{2} f_{SS}(dS)^2\\), because \\((dW)^2 = dt\\) makes it first-order in \\(dt\\) rather than negligible.", vi: "Từ số hạng Taylor bậc hai \\(\\tfrac{1}{2} f_{SS}(dS)^2\\), vì \\((dW)^2 = dt\\) khiến nó thành bậc nhất theo \\(dt\\) thay vì không đáng kể." },
            { en: "From rounding error in numerical simulation.", vi: "Từ sai số làm tròn trong mô phỏng số." },
            { en: "From the assumption that \\(f\\) is linear.", vi: "Từ giả định rằng \\(f\\) tuyến tính." }
          ],
          answer: 1,
          explain: {
            en: "Expand \\(df\\) to second order: \\(df = f_t\\,dt + f_S\\,dS + \\tfrac{1}{2} f_{SS}(dS)^2\\). In ordinary calculus \\((dS)^2\\) is order \\(dt^2\\) and vanishes. With \\(dS = a\\,dt + b\\,dW\\), the term \\((dS)^2\\) contains \\(b^2(dW)^2 = b^2\\,dt\\), a first-order contribution that survives. That is the Ito term.",
            vi: "Khai triển \\(df\\) tới bậc hai: \\(df = f_t\\,dt + f_S\\,dS + \\tfrac{1}{2} f_{SS}(dS)^2\\). Trong giải tích thông thường \\((dS)^2\\) là bậc \\(dt^2\\) và triệt tiêu. Với \\(dS = a\\,dt + b\\,dW\\), số hạng \\((dS)^2\\) chứa \\(b^2(dW)^2 = b^2\\,dt\\), một đóng góp bậc nhất còn sống sót. Đó chính là số hạng Ito."
          }
        },
        {
          q: {
            en: "Applying Ito to \\(f = \\ln S\\) under GBM \\(dS = \\mu S\\,dt + \\sigma S\\,dW\\) gives \\(d(\\ln S) =\\)",
            vi: "Áp dụng Ito cho \\(f = \\ln S\\) dưới GBM \\(dS = \\mu S\\,dt + \\sigma S\\,dW\\) cho \\(d(\\ln S) =\\)"
          },
          options: [
            { en: "\\(\\mu\\, dt + \\sigma\\, dW\\) - just the naive chain rule.", vi: "\\(\\mu\\, dt + \\sigma\\, dW\\) - chỉ là quy tắc dây chuyền ngây thơ." },
            { en: "\\((\\mu - \\tfrac{1}{2}\\sigma^2)\\, dt + \\sigma\\, dW\\) - the Ito correction subtracts \\(\\tfrac{1}{2}\\sigma^2\\) from the drift.", vi: "\\((\\mu - \\tfrac{1}{2}\\sigma^2)\\, dt + \\sigma\\, dW\\) - hiệu chỉnh Ito trừ \\(\\tfrac{1}{2}\\sigma^2\\) khỏi drift." },
            { en: "\\((\\mu + \\tfrac{1}{2}\\sigma^2)\\, dt + \\sigma\\, dW\\) - the correction adds.", vi: "\\((\\mu + \\tfrac{1}{2}\\sigma^2)\\, dt + \\sigma\\, dW\\) - hiệu chỉnh cộng vào." },
            { en: "\\(\\mu S\\, dt + \\sigma S\\, dW\\) - unchanged from the price SDE.", vi: "\\(\\mu S\\, dt + \\sigma S\\, dW\\) - không đổi so với SDE của giá." }
          ],
          answer: 1,
          explain: {
            en: "With \\(f = \\ln S\\): \\(f_S = 1/S\\), \\(f_{SS} = -1/S^2\\). Ito gives \\(d(\\ln S) = (\\mu S \\cdot \\tfrac{1}{S} + \\tfrac{1}{2}\\sigma^2 S^2 \\cdot (-\\tfrac{1}{S^2}))dt + \\sigma S \\cdot \\tfrac{1}{S}\\,dW = (\\mu - \\tfrac{1}{2}\\sigma^2)dt + \\sigma\\,dW\\). Integrating recovers the GBM solution \\(S_t = S_0 e^{(\\mu - \\sigma^2/2)t + \\sigma W_t}\\). The sign of the correction is negative.",
            vi: "Với \\(f = \\ln S\\): \\(f_S = 1/S\\), \\(f_{SS} = -1/S^2\\). Ito cho \\(d(\\ln S) = (\\mu S \\cdot \\tfrac{1}{S} + \\tfrac{1}{2}\\sigma^2 S^2 \\cdot (-\\tfrac{1}{S^2}))dt + \\sigma S \\cdot \\tfrac{1}{S}\\,dW = (\\mu - \\tfrac{1}{2}\\sigma^2)dt + \\sigma\\,dW\\). Tích phân khôi phục nghiệm GBM \\(S_t = S_0 e^{(\\mu - \\sigma^2/2)t + \\sigma W_t}\\). Dấu của hiệu chỉnh là âm."
          }
        }
      ]
    },
    {
      id: "l4-sde",
      minutes: 14,
      title: { en: "Stochastic differential equations", vi: "Phương trình vi phân ngẫu nhiên" },
      quiz: [
        {
          q: {
            en: "In the SDE \\(dX = a(X,t)\\,dt + b(X,t)\\,dW\\), what do \\(a\\) and \\(b\\) represent?",
            vi: "Trong SDE \\(dX = a(X,t)\\,dt + b(X,t)\\,dW\\), \\(a\\) và \\(b\\) đại diện cho điều gì?"
          },
          options: [
            { en: "\\(a\\) is the volatility and \\(b\\) is the trend.", vi: "\\(a\\) là biến động và \\(b\\) là xu hướng." },
            { en: "\\(a\\) is the drift (deterministic pull per unit time) and \\(b\\) is the diffusion (size of the random shock per \\(\\sqrt{dt}\\)).", vi: "\\(a\\) là drift (lực kéo tất định mỗi đơn vị thời gian) và \\(b\\) là khuếch tán (độ lớn của cú sốc ngẫu nhiên mỗi \\(\\sqrt{dt}\\))." },
            { en: "Both are random noise terms.", vi: "Cả hai đều là số hạng nhiễu ngẫu nhiên." },
            { en: "\\(a\\) and \\(b\\) must be constant.", vi: "\\(a\\) và \\(b\\) phải là hằng số." }
          ],
          answer: 1,
          explain: {
            en: "The drift \\(a\\) is the expected direction and speed; the diffusion \\(b\\) scales the Brownian shock. Both may depend on the current state \\(X\\) and time \\(t\\) - in GBM they are \\(a = \\mu X\\) and \\(b = \\sigma X\\); in Ornstein-Uhlenbeck \\(a = \\theta(m-X)\\) and \\(b = \\sigma\\).",
            vi: "Drift \\(a\\) là hướng và tốc độ kỳ vọng; khuếch tán \\(b\\) co giãn cú sốc Brown. Cả hai có thể phụ thuộc trạng thái hiện tại \\(X\\) và thời gian \\(t\\) - trong GBM chúng là \\(a = \\mu X\\) và \\(b = \\sigma X\\); trong Ornstein-Uhlenbeck \\(a = \\theta(m-X)\\) và \\(b = \\sigma\\)."
          }
        },
        {
          q: {
            en: "The Ornstein-Uhlenbeck process \\(dX = \\theta(m - X)\\,dt + \\sigma\\,dW\\) is used to model mean-reverting series (e.g. a pairs-trading spread). What does the drift do?",
            vi: "Quá trình Ornstein-Uhlenbeck \\(dX = \\theta(m - X)\\,dt + \\sigma\\,dW\\) dùng để mô hình chuỗi hồi quy về trung bình (vd chênh lệch trong pairs-trading). Drift làm gì?"
          },
          options: [
            { en: "Pushes \\(X\\) away from \\(m\\), amplifying deviations.", vi: "Đẩy \\(X\\) ra xa \\(m\\), khuếch đại các độ lệch." },
            { en: "Pulls \\(X\\) back toward the long-run level \\(m\\) at speed \\(\\theta\\); the further from \\(m\\), the stronger the pull.", vi: "Kéo \\(X\\) trở về mức dài hạn \\(m\\) với tốc độ \\(\\theta\\); càng xa \\(m\\), lực kéo càng mạnh." },
            { en: "Has no effect; only the diffusion matters.", vi: "Không có tác dụng; chỉ khuếch tán mới quan trọng." },
            { en: "Makes \\(X\\) grow exponentially like GBM.", vi: "Làm \\(X\\) tăng theo hàm mũ như GBM." }
          ],
          answer: 1,
          explain: {
            en: "When \\(X > m\\) the drift \\(\\theta(m-X)\\) is negative (pull down); when \\(X < m\\) it is positive (pull up). The strength is proportional to the distance from \\(m\\), so the process reverts. This connects directly to cointegration and pairs trading in Module 4 - a stationary spread is well described by an OU process.",
            vi: "Khi \\(X > m\\) drift \\(\\theta(m-X)\\) âm (kéo xuống); khi \\(X < m\\) nó dương (kéo lên). Cường độ tỉ lệ với khoảng cách tới \\(m\\), nên quá trình hồi quy. Điều này nối trực tiếp với đồng liên kết và pairs trading ở Chương 4 - một chênh lệch dừng được mô tả tốt bằng quá trình OU."
          }
        }
      ]
    },
    {
      id: "l5-risk-neutral",
      minutes: 15,
      title: { en: "Martingales and the risk-neutral measure", vi: "Martingale và độ đo trung hoà rủi ro" },
      quiz: [
        {
          q: {
            en: "A martingale is best described as:",
            vi: "Một martingale được mô tả đúng nhất là:"
          },
          options: [
            { en: "A process that always increases over time.", vi: "Một quá trình luôn tăng theo thời gian." },
            { en: "A process whose expected future value, given everything known now, equals its current value - a fair game with no predictable drift.", vi: "Một quá trình có giá trị tương lai kỳ vọng, cho trước mọi thứ đã biết hiện tại, bằng giá trị hiện tại - một trò chơi công bằng không có drift dự đoán được." },
            { en: "A process with zero volatility.", vi: "Một quá trình có biến động bằng 0." },
            { en: "Any process that follows Brownian motion.", vi: "Bất kỳ quá trình nào đi theo chuyển động Brown." }
          ],
          answer: 1,
          explain: {
            en: "Formally \\(\\mathbb{E}[M_t \\mid \\mathcal{F}_s] = M_s\\) for \\(s < t\\): the best forecast of the future is the present. It can still be highly volatile - it just has no exploitable trend. Discounted asset prices are martingales under the risk-neutral measure, which is what makes arbitrage-free pricing work.",
            vi: "Chính thức \\(\\mathbb{E}[M_t \\mid \\mathcal{F}_s] = M_s\\) với \\(s < t\\): dự báo tốt nhất về tương lai là hiện tại. Nó vẫn có thể biến động mạnh - chỉ là không có xu hướng khai thác được. Giá tài sản đã chiết khấu là martingale dưới độ đo trung hoà rủi ro, đó là điều làm việc định giá phi-chênh-lệch vận hành."
          }
        },
        {
          q: {
            en: "Changing to the risk-neutral measure \\(Q\\) replaces the real-world drift \\(\\mu\\) with:",
            vi: "Chuyển sang độ đo trung hoà rủi ro \\(Q\\) thay drift thế giới thực \\(\\mu\\) bằng:"
          },
          options: [
            { en: "Zero - all drift disappears.", vi: "Số 0 - mọi drift biến mất." },
            { en: "The risk-free rate \\(r\\), so every asset is priced as if it drifts at \\(r\\) and its price equals the discounted expected payoff under \\(Q\\).", vi: "Lãi suất phi rủi ro \\(r\\), nên mọi tài sản được định giá như thể nó drift ở \\(r\\) và giá của nó bằng payoff kỳ vọng đã chiết khấu dưới \\(Q\\)." },
            { en: "A doubled drift \\(2\\mu\\).", vi: "Drift gấp đôi \\(2\\mu\\)." },
            { en: "The volatility \\(\\sigma\\).", vi: "Biến động \\(\\sigma\\)." }
          ],
          answer: 1,
          explain: {
            en: "Girsanov's theorem lets us change the drift (but not the volatility) by reweighting probabilities. Under \\(Q\\) every asset drifts at \\(r\\), so a derivative's value is \\(e^{-rT}\\,\\mathbb{E}^Q[\\text{payoff}]\\). Investors' risk preferences vanish from the formula - this is the setup for Black-Scholes in Module 6.",
            vi: "Định lý Girsanov cho phép ta đổi drift (nhưng không đổi biến động) bằng cách gia quyền lại xác suất. Dưới \\(Q\\) mọi tài sản drift ở \\(r\\), nên giá trị của một phái sinh là \\(e^{-rT}\\,\\mathbb{E}^Q[\\text{payoff}]\\). Sở thích rủi ro của nhà đầu tư biến mất khỏi công thức - đây là nền tảng cho Black-Scholes ở Chương 6."
          }
        }
      ]
    }
  ]
});
