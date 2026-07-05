/* Module 6 - Derivatives pricing */
QP.registerModule({
  id: "m6-derivatives",
  order: 6,
  accent: "#B45309",
  title: { en: "Derivatives pricing", vi: "Định giá phái sinh" },
  subtitle: {
    en: "Pricing and hedging contracts whose value derives from an underlying - no-arbitrage, options and put-call parity, the binomial tree, Black-Scholes, and the Greeks.",
    vi: "Định giá và phòng hộ các hợp đồng có giá trị phái sinh từ một tài sản cơ sở - không có kênh lợi (no-arbitrage), quyền chọn và chẵn lẻ call-put, cây nhị thức, Black-Scholes, và các Greeks."
  },
  lessons: [
    {
      id: "l1-forwards",
      minutes: 13,
      title: { en: "Forwards, futures, and no-arbitrage", vi: "Hợp đồng kỳ hạn, tương lai, và không có kênh lợi (no-arbitrage)" },
      quiz: [
        {
          q: {
            en: "A non-dividend stock trades at $100, the one-year rate is 5%, yet a one-year forward is quoted at $103. What does no-arbitrage say?",
            vi: "Một cổ phiếu không cổ tức giao dịch ở $100, lãi suất một năm là 5%, nhưng hợp đồng kỳ hạn một năm được niêm yết ở $103. Không có kênh lợi (no-arbitrage) nói gì?"
          },
          options: [
            { en: "The forward is fairly priced.", vi: "Kỳ hạn được định giá đúng." },
            { en: "The fair forward is about $105.13, so the $103 quote is cheap - buy the forward, short the stock, and lock a riskless profit.", vi: "Kỳ hạn hợp lý là khoảng $105.13, nên mức $103 là rẻ - mua kỳ hạn, bán khống cổ phiếu, và khoá một khoản lời phi rủi ro." },
            { en: "The forward should equal the spot, $100.", vi: "Kỳ hạn phải bằng giá giao ngay, $100." },
            { en: "Forwards cannot be mispriced.", vi: "Kỳ hạn không thể bị định giá sai." }
          ],
          answer: 1,
          explain: {
            en: "The carry-arbitrage forward is \\(F = S e^{rT} = 100 e^{0.05} \\approx 105.13\\). A quote of $103 is below fair value, so you buy the cheap forward and replicate a short via selling the stock and investing the proceeds - a cash-and-carry arbitrage that nets the $2.13 gap risklessly. Such gaps are what enforce the formula.",
            vi: "Kỳ hạn theo kênh lợi cost-of-carry là \\(F = S e^{rT} = 100 e^{0.05} \\approx 105.13\\). Mức $103 thấp hơn giá trị hợp lý, nên bạn mua kỳ hạn rẻ và tái tạo vị thế bán bằng cách bán cổ phiếu rồi đầu tư số tiền thu được - một kênh lợi cash-and-carry ăn chắc khoản chênh $2.13 phi rủi ro. Chính các khoảng chênh này ép công thức phải đúng."
          }
        },
        {
          q: {
            en: "Why does a forward price depend on the risk-free rate and dividend yield, but NOT on your forecast of where the stock will be?",
            vi: "Vì sao giá kỳ hạn phụ thuộc lãi suất phi rủi ro và tỷ suất cổ tức, nhưng KHÔNG phụ thuộc dự báo của bạn về giá cổ phiếu tương lai?"
          },
          options: [
            { en: "Because forecasts are always wrong.", vi: "Vì dự báo luôn sai." },
            { en: "Because the forward can be replicated today by borrowing to buy the stock; the cost of that replication - not any forecast - pins the price.", vi: "Vì kỳ hạn có thể tái tạo ngay hôm nay bằng cách vay tiền mua cổ phiếu; chi phí tái tạo đó - chứ không phải dự báo nào - ghim giá lại." },
            { en: "Dividends are the only thing that matters.", vi: "Cổ tức là thứ duy nhất quan trọng." },
            { en: "The rate and dividend cancel out.", vi: "Lãi suất và cổ tức triệt tiêu nhau." }
          ],
          answer: 1,
          explain: {
            en: "Replication is the whole idea: buying the stock now with borrowed money exactly reproduces owning it at time T, so the forward must cost the same as that carry. Your expected return never enters, because both sides of the arbitrage share it. This 'the forecast drops out' theme returns in the binomial tree and Black-Scholes.",
            vi: "Tái tạo chính là ý tưởng cốt lõi: mua cổ phiếu bây giờ bằng tiền vay tái tạo chính xác việc nắm giữ nó tại thời điểm T, nên kỳ hạn phải có chi phí bằng khoản carry đó. Lợi suất kỳ vọng của bạn không bao giờ xuất hiện, vì cả hai vế của kênh lợi cùng chia sẻ nó. Chủ đề 'dự báo bị loại bỏ' này quay lại ở cây nhị thức và Black-Scholes."
          }
        }
      ]
    },
    {
      id: "l2-options-parity",
      minutes: 15,
      title: { en: "Options and put-call parity", vi: "Quyền chọn và chẵn lẻ call-put" },
      quiz: [
        {
          q: {
            en: "A European call and put share the same strike K and expiry. The call is worth $8, the put $3, the stock is $100, and \\(Ke^{-rT} = 96\\). Is parity satisfied?",
            vi: "Một quyền chọn mua (call) và bán (put) châu Âu cùng giá thực hiện K và ngày đáo hạn. Call đáng $8, put $3, cổ phiếu $100, và \\(Ke^{-rT} = 96\\). Chẵn lẻ có thoả không?"
          },
          options: [
            { en: "No - C − P should equal S − Ke^{-rT} = 4, but it is 5, signalling an arbitrage.", vi: "Không - C − P phải bằng S − Ke^{-rT} = 4, nhưng nó là 5, báo hiệu một kênh lợi." },
            { en: "Yes, parity always holds by definition.", vi: "Có, chẵn lẻ luôn đúng theo định nghĩa." },
            { en: "No - C − P should equal S + Ke^{-rT}.", vi: "Không - C − P phải bằng S + Ke^{-rT}." },
            { en: "Parity does not apply to European options.", vi: "Chẵn lẻ không áp dụng cho quyền chọn châu Âu." }
          ],
          answer: 0,
          explain: {
            en: "Put-call parity says \\(C - P = S - Ke^{-rT}\\). Here \\(S - Ke^{-rT} = 100 - 96 = 4\\), but \\(C - P = 8 - 3 = 5\\). The call is rich relative to the put, so you sell the call, buy the put, buy the stock, and borrow \\(Ke^{-rT}\\) - a locked riskless $1. Parity is an identity enforced by arbitrage, not an approximation.",
            vi: "Chẵn lẻ call-put nói \\(C - P = S - Ke^{-rT}\\). Ở đây \\(S - Ke^{-rT} = 100 - 96 = 4\\), nhưng \\(C - P = 8 - 3 = 5\\). Call đắt tương đối so với put, nên bạn bán call, mua put, mua cổ phiếu, và vay \\(Ke^{-rT}\\) - khoá chắc $1 phi rủi ro. Chẵn lẻ là một đẳng thức được kênh lợi ép buộc, không phải xấp xỉ."
          }
        },
        {
          q: {
            en: "What is the 'time value' of an option?",
            vi: "'Giá trị thời gian' của một quyền chọn là gì?"
          },
          options: [
            { en: "The interest earned on the premium.", vi: "Lãi kiếm được từ phí quyền chọn." },
            { en: "The part of the premium beyond intrinsic value - it pays for the chance the option moves further into the money before expiry.", vi: "Phần phí vượt trên giá trị nội tại - nó trả cho khả năng quyền chọn tiến sâu hơn vào vùng có lời trước khi đáo hạn." },
            { en: "The strike price minus the spot.", vi: "Giá thực hiện trừ giá giao ngay." },
            { en: "It is always zero for European options.", vi: "Luôn bằng 0 với quyền chọn châu Âu." }
          ],
          answer: 1,
          explain: {
            en: "Premium = intrinsic value + time value. Intrinsic is \\(\\max(S-K,0)\\) for a call - what you'd get exercising now. Time value is the extra you pay for optionality: the remaining chance of favourable moves. It is largest at-the-money and decays to zero at expiry (the Theta of Lesson 5).",
            vi: "Phí = giá trị nội tại + giá trị thời gian. Nội tại là \\(\\max(S-K,0)\\) với call - thứ bạn nhận nếu thực hiện ngay. Giá trị thời gian là phần trả thêm cho tính tuỳ chọn: khả năng còn lại của các biến động thuận lợi. Nó lớn nhất khi ngang giá (ATM) và suy giảm về 0 lúc đáo hạn (chính là Theta ở Bài 5)."
          }
        }
      ]
    },
    {
      id: "l3-binomial",
      minutes: 14,
      title: { en: "The binomial tree", vi: "Cây nhị thức" },
      quiz: [
        {
          q: {
            en: "In the one-step binomial model, why does the stock's real-world probability of going up NOT appear in the option price?",
            vi: "Trong mô hình nhị thức một bước, vì sao xác suất tăng giá thực (real-world) của cổ phiếu KHÔNG xuất hiện trong giá quyền chọn?"
          },
          options: [
            { en: "Because it is assumed to be 50%.", vi: "Vì nó được giả định là 50%." },
            { en: "Because the option is replicated exactly by a stock-plus-bond portfolio, whose cost depends only on u, d, and r - not on how likely each branch is.", vi: "Vì quyền chọn được tái tạo chính xác bằng danh mục cổ phiếu-cộng-trái phiếu, có chi phí chỉ phụ thuộc u, d và r - không phụ thuộc mỗi nhánh có khả năng bao nhiêu." },
            { en: "Because probabilities always cancel in ratios.", vi: "Vì các xác suất luôn triệt tiêu trong tỷ số." },
            { en: "Because the stock is risk-free.", vi: "Vì cổ phiếu là phi rủi ro." }
          ],
          answer: 1,
          explain: {
            en: "A delta-hedged portfolio of shares and a bond reproduces the option's payoff in both states, so no-arbitrage forces the option to cost what that portfolio costs. That cost involves \\(u, d, r\\) but never the real probability. Rewriting the price introduces the risk-neutral probability \\(q = (e^{r\\Delta t}-d)/(u-d)\\) - the Module 5 measure under which discounted prices are martingales.",
            vi: "Một danh mục cổ phiếu và trái phiếu được phòng hộ delta tái tạo payoff của quyền chọn ở cả hai trạng thái, nên no-arbitrage ép quyền chọn phải có chi phí bằng danh mục đó. Chi phí ấy liên quan \\(u, d, r\\) nhưng không bao giờ liên quan xác suất thực. Viết lại giá làm xuất hiện xác suất trung hoà rủi ro \\(q = (e^{r\\Delta t}-d)/(u-d)\\) - độ đo ở Chương 5 mà dưới đó giá chiết khấu là martingale."
          }
        },
        {
          q: {
            en: "As the number of steps in a binomial tree grows large (with steps scaled correctly), the option price converges to:",
            vi: "Khi số bước trong cây nhị thức tăng lớn (với các bước co giãn đúng cách), giá quyền chọn hội tụ về:"
          },
          options: [
            { en: "Zero.", vi: "Không." },
            { en: "The Black-Scholes price, because many small log-steps sum to a normal - a log-normal terminal price.", vi: "Giá Black-Scholes, vì nhiều bước log nhỏ cộng lại thành phân phối chuẩn - giá cuối log-chuẩn." },
            { en: "The intrinsic value only.", vi: "Chỉ giá trị nội tại." },
            { en: "A random number that never settles.", vi: "Một số ngẫu nhiên không bao giờ ổn định." }
          ],
          answer: 1,
          explain: {
            en: "With \\(u = e^{\\sigma\\sqrt{\\Delta t}}\\) and \\(d = 1/u\\), the sum of many independent log-steps tends (Central Limit Theorem) to a normal log return, so the terminal price is log-normal - exactly the Black-Scholes assumption. The discrete tree is the continuous formula in disguise, which is why both give the same number in the limit.",
            vi: "Với \\(u = e^{\\sigma\\sqrt{\\Delta t}}\\) và \\(d = 1/u\\), tổng của nhiều bước log độc lập tiến (Định lý giới hạn trung tâm) tới một log return chuẩn, nên giá cuối là log-chuẩn - đúng giả định Black-Scholes. Cây rời rạc là công thức liên tục trá hình, đó là lý do cả hai cho cùng một con số ở giới hạn."
          }
        }
      ]
    },
    {
      id: "l4-black-scholes",
      minutes: 16,
      title: { en: "The Black-Scholes-Merton formula", vi: "Công thức Black-Scholes-Merton" },
      quiz: [
        {
          q: {
            en: "In the Black-Scholes call formula \\(C = S\\,N(d_1) - Ke^{-rT}N(d_2)\\), what does \\(N(d_2)\\) represent?",
            vi: "Trong công thức call Black-Scholes \\(C = S\\,N(d_1) - Ke^{-rT}N(d_2)\\), \\(N(d_2)\\) biểu diễn điều gì?"
          },
          options: [
            { en: "The option's delta.", vi: "Delta của quyền chọn." },
            { en: "The risk-neutral probability that the call finishes in the money (is exercised).", vi: "Xác suất trung hoà rủi ro rằng call kết thúc có lời (được thực hiện)." },
            { en: "The volatility of the stock.", vi: "Biến động của cổ phiếu." },
            { en: "The interest rate.", vi: "Lãi suất." }
          ],
          answer: 1,
          explain: {
            en: "Under the risk-neutral measure, \\(N(d_2)\\) is the probability \\(S_T > K\\), i.e. the chance of exercise. \\(N(d_1)\\), by contrast, is the option's delta - the hedge ratio - and also appears when weighting the expected stock value received on exercise. The two are linked by \\(d_2 = d_1 - \\sigma\\sqrt{T}\\).",
            vi: "Dưới độ đo trung hoà rủi ro, \\(N(d_2)\\) là xác suất \\(S_T > K\\), tức khả năng được thực hiện. Trái lại, \\(N(d_1)\\) là delta của quyền chọn - tỷ lệ phòng hộ - và cũng xuất hiện khi đánh trọng số giá trị cổ phiếu kỳ vọng nhận được lúc thực hiện. Hai đại lượng liên hệ qua \\(d_2 = d_1 - \\sigma\\sqrt{T}\\)."
          }
        },
        {
          q: {
            en: "Which input to Black-Scholes is NOT directly observable in the market?",
            vi: "Đầu vào nào của Black-Scholes KHÔNG quan sát trực tiếp được trên thị trường?"
          },
          options: [
            { en: "The spot price S.", vi: "Giá giao ngay S." },
            { en: "The strike K.", vi: "Giá thực hiện K." },
            { en: "The future volatility \\(\\sigma\\) over the option's life.", vi: "Biến động tương lai \\(\\sigma\\) trong suốt đời quyền chọn." },
            { en: "The time to expiry T.", vi: "Thời gian tới đáo hạn T." }
          ],
          answer: 2,
          explain: {
            en: "\\(S, K, T\\) and (closely) \\(r\\) are all known. The one genuinely unknown input is the future volatility \\(\\sigma\\). This single soft spot is why traders invert the formula to back out 'implied volatility' from prices - the subject of Lesson 6.",
            vi: "\\(S, K, T\\) và (gần đúng) \\(r\\) đều đã biết. Đầu vào thực sự chưa biết duy nhất là biến động tương lai \\(\\sigma\\). Điểm yếu duy nhất này là lý do các nhà giao dịch đảo ngược công thức để suy ra 'biến động ngụ ý' từ giá - chủ đề của Bài 6."
          }
        }
      ]
    },
    {
      id: "l5-greeks",
      minutes: 15,
      title: { en: "The Greeks: sensitivities and hedging", vi: "Các Greeks: độ nhạy và phòng hộ" },
      quiz: [
        {
          q: {
            en: "A call has a delta of 0.60. What does a delta-hedged options desk do, and why?",
            vi: "Một call có delta 0.60. Một bàn giao dịch quyền chọn được phòng hộ delta làm gì, và vì sao?"
          },
          options: [
            { en: "Buy 0.60 shares per call sold, to neutralize first-order sensitivity to the stock's moves.", vi: "Mua 0.60 cổ phiếu cho mỗi call đã bán, để trung hoà độ nhạy bậc nhất với biến động của cổ phiếu." },
            { en: "Buy 60 shares regardless of position size.", vi: "Mua 60 cổ phiếu bất kể quy mô vị thế." },
            { en: "Sell the stock short to profit from the call.", vi: "Bán khống cổ phiếu để kiếm lời từ call." },
            { en: "Nothing - delta is not hedgeable.", vi: "Không làm gì - delta không thể phòng hộ." }
          ],
          answer: 0,
          explain: {
            en: "Delta \\(= \\partial C/\\partial S = N(d_1)\\) is the hedge ratio: holding 0.60 shares per short call makes the combined position insensitive to small stock moves. Because delta itself changes as S moves (that rate is Gamma), the hedge must be rebalanced continuously - dynamic replication, the practical heart of Black-Scholes.",
            vi: "Delta \\(= \\partial C/\\partial S = N(d_1)\\) là tỷ lệ phòng hộ: nắm 0.60 cổ phiếu cho mỗi call bán khống làm vị thế gộp không nhạy với biến động nhỏ của cổ phiếu. Vì bản thân delta thay đổi khi S di chuyển (tốc độ đó là Gamma), phòng hộ phải được tái cân bằng liên tục - tái tạo động, trái tim thực hành của Black-Scholes."
          }
        },
        {
          q: {
            en: "A long option position has positive Gamma but negative Theta. What trade-off does this express?",
            vi: "Một vị thế quyền chọn mua (long) có Gamma dương nhưng Theta âm. Nó thể hiện sự đánh đổi nào?"
          },
          options: [
            { en: "You gain from large moves in either direction (Gamma) but pay for it through time decay each day (Theta).", vi: "Bạn hưởng lợi từ biến động lớn theo cả hai hướng (Gamma) nhưng trả giá qua sự suy giảm theo thời gian mỗi ngày (Theta)." },
            { en: "Gamma and Theta always cancel to zero.", vi: "Gamma và Theta luôn triệt tiêu về 0." },
            { en: "You lose from large moves and gain from calm markets.", vi: "Bạn lỗ khi biến động lớn và lời khi thị trường yên ắng." },
            { en: "Theta and Gamma measure the same thing.", vi: "Theta và Gamma đo cùng một thứ." }
          ],
          answer: 0,
          explain: {
            en: "Long options are long Gamma: rehedging a curved payoff buys low and sells high, profiting from realized movement. The rent for that convexity is Theta - the option loses time value as expiry nears. A position wins if realized volatility exceeds the implied volatility baked into the premium; otherwise Theta eats the Gamma gains.",
            vi: "Vị thế long quyền chọn là long Gamma: tái phòng hộ một payoff cong sẽ mua thấp bán cao, kiếm lời từ chuyển động thực. Tiền thuê cho độ lồi đó là Theta - quyền chọn mất giá trị thời gian khi gần đáo hạn. Vị thế thắng nếu biến động thực vượt biến động ngụ ý đã nằm trong phí; ngược lại Theta ăn hết lợi nhuận Gamma."
          }
        }
      ]
    },
    {
      id: "l6-implied-vol",
      minutes: 14,
      title: { en: "Implied volatility and the smile", vi: "Biến động ngụ ý và nụ cười biến động" },
      quiz: [
        {
          q: {
            en: "What exactly is 'implied volatility'?",
            vi: "'Biến động ngụ ý' (implied volatility) chính xác là gì?"
          },
          options: [
            { en: "The historical standard deviation of past returns.", vi: "Độ lệch chuẩn lịch sử của lợi suất quá khứ." },
            { en: "The single \\(\\sigma\\) that, plugged into Black-Scholes, makes the model price equal the option's market price.", vi: "Giá trị \\(\\sigma\\) duy nhất mà, khi thay vào Black-Scholes, làm giá mô hình bằng giá thị trường của quyền chọn." },
            { en: "The volatility the exchange publishes each morning.", vi: "Biến động mà sàn công bố mỗi sáng." },
            { en: "Always equal to 20%.", vi: "Luôn bằng 20%." }
          ],
          answer: 1,
          explain: {
            en: "Implied volatility inverts Black-Scholes: given the traded price, you solve for the \\(\\sigma\\) that reproduces it. It is the market's forward-looking estimate of volatility, not a backward-looking historical number. Because it is monotonic in price, the inversion is unique and numerically easy.",
            vi: "Biến động ngụ ý đảo ngược Black-Scholes: cho trước giá giao dịch, bạn giải ra \\(\\sigma\\) tái tạo giá đó. Nó là ước lượng biến động hướng-tới-tương-lai của thị trường, không phải con số lịch sử hướng-về-quá-khứ. Vì giá đơn điệu theo \\(\\sigma\\), phép đảo ngược là duy nhất và dễ tính bằng số."
          }
        },
        {
          q: {
            en: "Equity index options show a 'skew': out-of-the-money puts have higher implied vol than out-of-the-money calls. Why?",
            vi: "Quyền chọn chỉ số cổ phiếu thể hiện 'độ nghiêng' (skew): put ngoài giá (OTM) có biến động ngụ ý cao hơn call ngoài giá (OTM). Vì sao?"
          },
          options: [
            { en: "Black-Scholes is exactly right, so vol must be flat.", vi: "Black-Scholes hoàn toàn đúng, nên biến động phải phẳng." },
            { en: "The market prices in fat left tails - crash fear - which Black-Scholes' constant-vol, log-normal assumption underweights.", vi: "Thị trường định giá đuôi trái dày - nỗi sợ sụp đổ - điều mà giả định biến động hằng, log-chuẩn của Black-Scholes đánh giá thấp." },
            { en: "Puts are simply more expensive to trade.", vi: "Put đơn giản là đắt hơn để giao dịch." },
            { en: "It is a data error.", vi: "Đó là lỗi dữ liệu." }
          ],
          answer: 1,
          explain: {
            en: "Real index returns have fat left tails and crashes (Modules 1-2), which constant-volatility Black-Scholes cannot capture. Traders compensate by paying up for downside protection, lifting the implied vol of low-strike puts. The resulting smile/skew is the market's correction to the model - and the VIX summarizes this implied-vol level for the S&P 500.",
            vi: "Lợi suất chỉ số thực có đuôi trái dày và các cú sụp (Chương 1-2), điều mà Black-Scholes biến động hằng không nắm được. Nhà giao dịch bù lại bằng cách trả giá cao cho bảo vệ khi giảm, đẩy biến động ngụ ý của put giá thấp lên. Nụ cười/độ nghiêng kết quả là sự hiệu chỉnh của thị trường lên mô hình - và VIX tóm tắt mức biến động ngụ ý này cho chỉ số S&P 500."
          }
        }
      ]
    }
  ]
});
