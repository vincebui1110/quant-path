/* Module 8 - Quantitative trading  (capstone module) */
QP.registerModule({
  id: "m8-trading",
  order: 8,
  accent: "#15803D",
  title: { en: "Quantitative trading", vi: "Giao dịch định lượng" },
  subtitle: {
    en: "Turning ideas into tested, tradable strategies - alpha and signals, honest backtesting, transaction costs, and how not to fool yourself. The capstone module.",
    vi: "Biến ý tưởng thành chiến lược đã kiểm định và giao dịch được - alpha và tín hiệu, backtest trung thực, chi phí giao dịch, và cách không tự đánh lừa mình. Chương tổng kết."
  },
  lessons: [
    {
      id: "l1-alpha-signals",
      minutes: 13,
      title: { en: "Alpha, signals, and the research process", vi: "Alpha, tín hiệu, và quy trình nghiên cứu" },
      quiz: [
        {
          q: {
            en: "In the sense used by quants, what is \"alpha\"?",
            vi: "Theo nghĩa mà quant dùng, \"alpha\" là gì?"
          },
          options: [
            { en: "Any positive return a strategy makes.", vi: "Bất kỳ lợi suất dương nào một chiến lược tạo ra." },
            { en: "The part of return not explained by exposure to known risk factors - return above what the CAPM/factor model predicts.", vi: "Phần lợi suất không được giải thích bởi phơi nhiễm với các yếu tố rủi ro đã biết - lợi suất vượt trên mức mô hình CAPM/factor dự đoán." },
            { en: "The volatility of the strategy.", vi: "Biến động của chiến lược." },
            { en: "The correlation of the strategy with the market.", vi: "Tương quan của chiến lược với thị trường." }
          ],
          answer: 1,
          explain: {
            en: "Alpha is risk-adjusted excess return - what is left after you strip out compensation for bearing known factors (market beta from Module 3, plus value, momentum, size, etc.). A large raw return that is just leveraged market beta is not alpha. Isolating true alpha is the whole game.",
            vi: "Alpha là lợi suất vượt trội đã điều chỉnh rủi ro - phần còn lại sau khi bạn bóc đi khoản đền bù cho việc gánh các yếu tố đã biết (beta thị trường từ Chương 3, cộng value, momentum, size, v.v.). Một lợi suất thô lớn chỉ là beta thị trường có đòn bẩy thì không phải alpha. Cô lập alpha thật là toàn bộ cuộc chơi."
          }
        },
        {
          q: {
            en: "The fundamental law of active management is often written IR ≈ IC·√N. If your information coefficient (IC) is fixed, what does the law say about breadth N?",
            vi: "Định luật cơ bản của quản lý chủ động thường viết IR ≈ IC·√N. Nếu hệ số thông tin (IC) cố định, định luật nói gì về độ rộng N?"
          },
          options: [
            { en: "Breadth is irrelevant; only skill (IC) matters.", vi: "Độ rộng không liên quan; chỉ kỹ năng (IC) mới quan trọng." },
            { en: "Applying a small edge across many independent bets raises the information ratio, growing with the square root of the number of bets.", vi: "Áp một lợi thế nhỏ lên nhiều đặt cược độc lập sẽ nâng tỷ số thông tin, tăng theo căn bậc hai của số lượng đặt cược." },
            { en: "More bets always lower the information ratio.", vi: "Nhiều đặt cược luôn làm giảm tỷ số thông tin." },
            { en: "Doubling breadth doubles the information ratio.", vi: "Nhân đôi độ rộng làm nhân đôi tỷ số thông tin." }
          ],
          answer: 1,
          explain: {
            en: "IR ≈ IC·√N says performance is skill per bet times the square root of the number of (independent) bets. A tiny IC can still build a strong strategy if applied broadly and independently - and doubling breadth multiplies IR by only √2, the same √n tax on precision seen in Module 1.",
            vi: "IR ≈ IC·√N nói hiệu quả bằng kỹ năng mỗi cược nhân căn bậc hai của số cược (độc lập). Một IC nhỏ vẫn có thể dựng nên chiến lược mạnh nếu áp rộng và độc lập - và nhân đôi độ rộng chỉ nhân IR với √2, đúng thứ thuế √n lên độ chính xác đã thấy ở Chương 1."
          }
        }
      ]
    },
    {
      id: "l2-backtesting",
      minutes: 14,
      title: { en: "Backtesting: methodology and pitfalls", vi: "Backtest: phương pháp và cạm bẫy" },
      quiz: [
        {
          q: {
            en: "A backtest ranks stocks each morning using that same day's closing price and buys the top names. What bias is this?",
            vi: "Một backtest xếp hạng cổ phiếu mỗi sáng bằng chính giá đóng cửa của ngày đó rồi mua các mã dẫn đầu. Đây là loại thiên lệch gì?"
          },
          options: [
            { en: "Survivorship bias.", vi: "Thiên lệch sống sót (survivorship bias)." },
            { en: "Look-ahead bias - the strategy uses information (the close) that would not have been available at the decision time (the morning).", vi: "Thiên lệch nhìn trước (look-ahead bias) - chiến lược dùng thông tin (giá đóng cửa) chưa thể có tại thời điểm ra quyết định (buổi sáng)." },
            { en: "No bias; using the close is standard.", vi: "Không thiên lệch; dùng giá đóng cửa là chuẩn." },
            { en: "Transaction-cost bias.", vi: "Thiên lệch chi phí giao dịch." }
          ],
          answer: 1,
          explain: {
            en: "Look-ahead bias means the backtest peeks at data from the future relative to the moment it acts. Ranking on today's close but trading in the morning is impossible in real time; it silently injects foresight and inflates results. Every signal must use only information available strictly before the trade.",
            vi: "Look-ahead bias nghĩa là backtest lén nhìn dữ liệu từ tương lai so với thời điểm nó hành động. Xếp hạng theo giá đóng cửa hôm nay nhưng giao dịch buổi sáng là bất khả thi theo thời gian thực; nó âm thầm bơm khả năng tiên tri và thổi phồng kết quả. Mọi tín hiệu phải chỉ dùng thông tin có sẵn nghiêm ngặt trước khi giao dịch."
          }
        },
        {
          q: {
            en: "Why does testing hundreds of parameter combinations and keeping the best make a backtest untrustworthy?",
            vi: "Vì sao thử hàng trăm tổ hợp tham số rồi giữ cái tốt nhất khiến một backtest không đáng tin?"
          },
          options: [
            { en: "It uses too much computer time.", vi: "Nó tốn quá nhiều thời gian máy tính." },
            { en: "The best of many tests is likely a lucky fit to noise (overfitting/multiple testing), so it rarely survives out-of-sample.", vi: "Cái tốt nhất trong nhiều lần thử nhiều khả năng là sự khớp may mắn với nhiễu (overfitting/kiểm định bội), nên hiếm khi sống sót ngoài mẫu." },
            { en: "More parameters always reduce returns.", vi: "Nhiều tham số luôn làm giảm lợi suất." },
            { en: "It is fine as long as the in-sample Sharpe is high.", vi: "Không sao miễn là Sharpe trong mẫu cao." }
          ],
          answer: 1,
          explain: {
            en: "This is the multiple-testing problem from Module 1 l6. Search enough configurations and some will look brilliant purely by chance. The winner is selected for luck as much as skill, so it collapses out-of-sample. Guard with train/validation/test splits, walk-forward analysis, and few parameters.",
            vi: "Đây chính là vấn đề kiểm định bội từ Chương 1 bài 6. Tìm đủ nhiều cấu hình thì vài cái sẽ trông xuất sắc thuần do ngẫu nhiên. Cái thắng được chọn vì may mắn nhiều như vì kỹ năng, nên nó sụp đổ ngoài mẫu. Phòng vệ bằng chia train/validation/test, phân tích walk-forward, và ít tham số."
          }
        }
      ]
    },
    {
      id: "l3-costs",
      minutes: 13,
      title: { en: "Transaction costs, slippage, and market impact", vi: "Chi phí giao dịch, trượt giá, và tác động thị trường" },
      quiz: [
        {
          q: {
            en: "A strategy has a beautiful gross Sharpe of 2.5 but trades 400% turnover per month against a round-trip cost of 15 bps. Why might it still be worthless?",
            vi: "Một chiến lược có Sharpe gộp (gross) đẹp 2.5 nhưng vòng quay 400% mỗi tháng với chi phí khứ hồi 15 bps. Vì sao nó vẫn có thể vô giá trị?"
          },
          options: [
            { en: "High turnover has no effect on returns.", vi: "Vòng quay cao không ảnh hưởng đến lợi suất." },
            { en: "Costs scale with turnover, so heavy trading can eat most or all of the gross alpha, leaving a poor net Sharpe.", vi: "Chi phí co giãn theo vòng quay, nên giao dịch dày đặc có thể ăn phần lớn hoặc toàn bộ alpha gộp, để lại Sharpe ròng kém." },
            { en: "Gross Sharpe already includes costs.", vi: "Sharpe gộp đã bao gồm chi phí." },
            { en: "A high Sharpe guarantees profit after costs.", vi: "Sharpe cao bảo đảm lợi nhuận sau chi phí." }
          ],
          answer: 1,
          explain: {
            en: "Net return = gross return − (turnover × cost per trade). At 400% monthly turnover and 15 bps, costs run ~0.60% per month, which can swamp a thin gross edge. The number that matters is the net Sharpe after realistic costs; a gorgeous gross backtest that ignores them is a mirage.",
            vi: "Lợi suất ròng = lợi suất gộp − (vòng quay × chi phí mỗi giao dịch). Ở vòng quay 400%/tháng và 15 bps, chi phí khoảng ~0.60% mỗi tháng, đủ để nhấn chìm một lợi thế gộp mỏng. Con số quan trọng là Sharpe ròng sau chi phí thực tế; một backtest gộp lộng lẫy mà bỏ qua chúng chỉ là ảo ảnh."
          }
        }
      ]
    },
    {
      id: "l4-execution",
      minutes: 12,
      title: { en: "Execution and market microstructure", vi: "Thực thi và vi cấu trúc thị trường" },
      quiz: [
        {
          q: {
            en: "You send a large market buy order. What is \"adverse selection\" from the perspective of the limit-order (maker) you trade against?",
            vi: "Bạn gửi một lệnh mua thị trường lớn. \"Lựa chọn bất lợi (adverse selection)\" theo góc nhìn của người đặt lệnh giới hạn (maker) mà bạn khớp vào là gì?"
          },
          options: [
            { en: "The maker always profits from providing liquidity.", vi: "Maker luôn có lợi từ việc cung cấp thanh khoản." },
            { en: "The maker tends to get filled precisely when the taker has better information, so passive orders are filled disproportionately by informed flow that then moves against them.", vi: "Maker có xu hướng bị khớp đúng lúc taker có thông tin tốt hơn, nên lệnh thụ động bị khớp bởi dòng lệnh có thông tin và giá sau đó đi ngược lại họ." },
            { en: "It means market orders never fill.", vi: "Nó nghĩa là lệnh thị trường không bao giờ khớp." },
            { en: "It is the exchange fee charged to takers.", vi: "Đó là phí sàn thu của taker." }
          ],
          answer: 1,
          explain: {
            en: "A resting limit order is a free option the market can pick off. It gets filled most readily when the aggressor knows something - so the maker is adversely selected, buying just before prices fall and selling just before they rise. This is why the quoted (decision) price and the realized fill can diverge, and why liquidity providers charge a spread.",
            vi: "Một lệnh giới hạn đang nằm chờ là một quyền chọn miễn phí mà thị trường có thể nhặt. Nó dễ bị khớp nhất khi bên chủ động biết điều gì đó - nên maker bị lựa chọn bất lợi, mua ngay trước khi giá rớt và bán ngay trước khi giá lên. Đây là lý do giá niêm yết (giá quyết định) và giá khớp thực có thể lệch nhau, và vì sao người cung cấp thanh khoản thu spread."
          }
        }
      ]
    },
    {
      id: "l5-evaluation",
      minutes: 15,
      title: { en: "Evaluating strategies honestly", vi: "Đánh giá chiến lược một cách trung thực" },
      quiz: [
        {
          q: {
            en: "You tried 50 strategy variants and the best has an in-sample Sharpe of 1.8. What does the \"deflated Sharpe ratio\" idea tell you?",
            vi: "Bạn đã thử 50 biến thể chiến lược và cái tốt nhất có Sharpe trong mẫu 1.8. Ý tưởng \"tỷ số Sharpe đã khử phóng đại (deflated Sharpe)\" nói gì với bạn?"
          },
          options: [
            { en: "A Sharpe of 1.8 is always impressive, regardless of how many variants were tried.", vi: "Sharpe 1.8 luôn ấn tượng, bất kể đã thử bao nhiêu biến thể." },
            { en: "Because it is the maximum over 50 trials, the expected best Sharpe under pure luck is already well above zero, so 1.8 must be discounted for the number of trials before you believe it.", vi: "Vì đó là giá trị lớn nhất trên 50 lần thử, Sharpe tốt nhất kỳ vọng dưới thuần may rủi đã cao hơn 0 đáng kể, nên phải chiết khấu 1.8 theo số lần thử trước khi tin nó." },
            { en: "The deflated Sharpe adds trades to boost the ratio.", vi: "Deflated Sharpe thêm giao dịch để tăng tỷ số." },
            { en: "Trials do not affect the significance of a Sharpe ratio.", vi: "Số lần thử không ảnh hưởng đến ý nghĩa của tỷ số Sharpe." }
          ],
          answer: 1,
          explain: {
            en: "Selecting the maximum Sharpe over many trials inflates it: even random strategies produce a best-of-50 that looks good. The deflated Sharpe ratio adjusts the observed Sharpe for the number of trials (and for track-record length, skew, and kurtosis), asking whether it beats what luck alone would deliver. This is the multiple-testing lesson of Module 1 applied to the capstone judgment.",
            vi: "Chọn Sharpe lớn nhất qua nhiều lần thử làm nó bị phóng đại: ngay cả chiến lược ngẫu nhiên cũng cho một cái tốt-nhất-trên-50 trông đẹp. Deflated Sharpe điều chỉnh Sharpe quan sát theo số lần thử (và theo độ dài lịch sử, độ xiên, độ nhọn), hỏi xem nó có vượt mức mà chỉ may rủi mang lại không. Đây là bài học kiểm định bội của Chương 1 áp vào phán đoán tổng kết."
          }
        },
        {
          q: {
            en: "Live performance of a new strategy usually decays relative to its backtest. Which combination best explains why?",
            vi: "Hiệu quả thực chiến (live) của một chiến lược mới thường suy giảm so với backtest. Tổ hợp nào giải thích tốt nhất vì sao?"
          },
          options: [
            { en: "Only bad luck; the edge is genuine and permanent.", vi: "Chỉ do xui; lợi thế là thật và vĩnh viễn." },
            { en: "Overfitting (in-sample luck) plus alpha decay (edges get arbitraged away) plus crowding (others trade the same signal).", vi: "Overfitting (may mắn trong mẫu) cộng alpha decay (lợi thế bị chênh lệch giá xoá bỏ) cộng crowding (người khác cũng giao dịch cùng tín hiệu)." },
            { en: "Transaction costs fall over time, so nothing decays.", vi: "Chi phí giao dịch giảm theo thời gian, nên không có gì suy giảm." },
            { en: "Backtests always understate true performance.", vi: "Backtest luôn đánh giá thấp hiệu quả thật." }
          ],
          answer: 1,
          explain: {
            en: "The backtest was partly fitted to noise, so some of its Sharpe was never real (overfitting). Genuine edges also erode as markets adapt and as costs and capacity bite (alpha decay), and as more capital crowds the same trade. Honest evaluation combines a deflated Sharpe, drawdown (Module 2), turnover, and capacity - held together by the model humility from Module 1.",
            vi: "Backtest đã khớp một phần với nhiễu, nên một phần Sharpe của nó chưa bao giờ thật (overfitting). Lợi thế thật cũng bào mòn khi thị trường thích nghi và khi chi phí, năng lực hấp thụ cắn vào (alpha decay), và khi nhiều vốn chen chúc cùng một giao dịch (crowding). Đánh giá trung thực kết hợp deflated Sharpe, drawdown (Chương 2), vòng quay, và năng lực - gắn kết bởi sự khiêm tốn về mô hình từ Chương 1."
          }
        }
      ]
    }
  ]
});
