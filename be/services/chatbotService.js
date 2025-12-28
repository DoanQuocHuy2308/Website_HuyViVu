const tourService = require("./tourService");
const vouchersService = require("./vouchersService");
const destinationsService = require("./destinationsService");
const regionsService = require("./regionsService");
const servicesService = require("./servicesService");
const tourReviewsService = require("./tourReviewsService");
const tourTypeService = require("./tourTypeService");
const bookingTourService = require("./bookingTourService");

const conversationHistories = new Map();

const functions = [
  {
    name: "searchTours",
    description:
      "Tìm kiếm các tour du lịch theo tiêu chí như tên, địa điểm, khu vực, giá cả",
    parameters: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Từ khóa tìm kiếm (tên tour, địa điểm)",
        },
        region: {
          type: "string",
          description: "Khu vực (Miền Bắc, Miền Trung, Miền Nam)",
        },
        maxPrice: {
          type: "number",
          description: "Giá tối đa",
        },
      },
    },
  },
  {
    name: "getTourDetails",
    description: "Lấy thông tin chi tiết của một tour cụ thể",
    parameters: {
      type: "object",
      properties: {
        tourId: {
          type: "string",
          description: "ID của tour",
        },
      },
      required: ["tourId"],
    },
  },
  {
    name: "searchVouchers",
    description: "Tìm kiếm các mã giảm giá đang khả dụng",
    parameters: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Từ khóa tìm kiếm voucher",
        },
      },
    },
  },
  {
    name: "getDestinations",
    description: "Lấy danh sách tất cả các điểm đến",
    parameters: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "getRegions",
    description: "Lấy danh sách các khu vực du lịch",
    parameters: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "getCheapTours",
    description:
      "Lấy danh sách các tour có giá rẻ nhất, phù hợp cho người có ngân sách hạn chế",
    parameters: {
      type: "object",
      properties: {
        limit: {
          type: "number",
          description: "Số lượng tour muốn lấy (mặc định 5)",
        },
      },
    },
  },
  {
    name: "getUpcomingTours",
    description:
      "Lấy danh sách các tour sắp khởi hành trong thời gian tới (7-30 ngày)",
    parameters: {
      type: "object",
      properties: {
        days: {
          type: "number",
          description: "Số ngày tới (mặc định 30)",
        },
      },
    },
  },
  {
    name: "getBestVouchers",
    description:
      "Lấy danh sách các voucher có mức giảm giá cao nhất đang khả dụng",
    parameters: {
      type: "object",
      properties: {
        limit: {
          type: "number",
          description: "Số lượng voucher muốn lấy (mặc định 5)",
        },
      },
    },
  },
  {
    name: "searchServices",
    description:
      "Tìm kiếm các dịch vụ (khách sạn, nhà hàng, v.v.) theo tên hoặc loại",
    parameters: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Từ khóa tìm kiếm dịch vụ",
        },
      },
    },
  },
  {
    name: "getTourReviews",
    description: "Lấy danh sách đánh giá của một tour cụ thể",
    parameters: {
      type: "object",
      properties: {
        tourId: {
          type: "string",
          description: "ID của tour cần xem đánh giá",
        },
      },
      required: ["tourId"],
    },
  },
  {
    name: "getTourTypes",
    description:
      "Lấy danh sách tất cả các loại tour (du lịch văn hóa, mạo hiểm, sinh thái, v.v.)",
    parameters: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "getMyBookings",
    description: "Lấy danh sách các booking/đơn hàng của người dùng hiện tại",
    parameters: {
      type: "object",
      properties: {
        userId: {
          type: "string",
          description: "ID của người dùng",
        },
      },
      required: ["userId"],
    },
  },
  {
    name: "searchToursByType",
    description: "Tìm kiếm tour theo loại tour cụ thể",
    parameters: {
      type: "object",
      properties: {
        tourTypeName: {
          type: "string",
          description:
            "Tên loại tour (ví dụ: Du lịch văn hóa, Du lịch mạo hiểm)",
        },
      },
    },
  },
  {
    name: "getServiceDetails",
    description: "Lấy thông tin chi tiết của một dịch vụ cụ thể",
    parameters: {
      type: "object",
      properties: {
        serviceId: {
          type: "string",
          description: "ID của dịch vụ",
        },
      },
      required: ["serviceId"],
    },
  },
];

async function executeFunctionCall(functionName, args) {
  try {
    switch (functionName) {
      case "searchTours":
        const tours = await tourService.getAllTours();
        let filtered = tours;

        if (args.query) {
          const query = args.query.toLowerCase();
          filtered = filtered.filter(
            (tour) =>
              tour.name.toLowerCase().includes(query) ||
              tour.description?.toLowerCase().includes(query)
          );
        }

        if (args.region) {
          filtered = filtered.filter(
            (tour) =>
              tour.destination_id_start_destination?.region?.name ===
              args.region
          );
        }

        if (args.maxPrice) {
          filtered = filtered.filter((tour) =>
            tour.tour_departures?.some(
              (dep) => dep.adult_price <= args.maxPrice
            )
          );
        }

        return filtered.slice(0, 5).map((tour) => ({
          id: tour.id,
          name: tour.name,
          description: tour.description,
          duration: tour.duration,
          price: tour.tour_departures?.[0]?.adult_price || 0,
          image: tour.tour_images?.[0]?.image_url,
          region: tour.destination_id_start_destination?.region?.name,
          destination_start: tour.destination_id_start_destination?.name,
          destination_end: tour.destination_id_end_destination?.name,
        }));

      case "getTourDetails":
        const tour = await tourService.getTourById(args.tourId);
        return {
          id: tour.id,
          name: tour.name,
          description: tour.description,
          duration: tour.duration,
          departures: tour.tour_departures?.map((dep) => ({
            id: dep.id,
            date: dep.departure_date,
            price: dep.adult_price,
            available: dep.available_seats,
          })),
        };

      case "searchVouchers":
        const vouchers = await vouchersService.getAllVouchers();
        console.log("[Chatbot] Total vouchers:", vouchers.length);
        if (vouchers.length > 0) {
          console.log(
            "[Chatbot] First voucher:",
            JSON.stringify(vouchers[0], null, 2)
          );
        }

        // Filter active vouchers (case-insensitive)
        const currentDate = new Date();
        let activeVouchers = vouchers.filter((v) => {
          // Check status
          if (!v.status || v.status.toLowerCase() !== "active") return false;

          // Check expiration
          if (v.end_date) {
            const endDate = new Date(v.end_date);
            if (currentDate > endDate) return false;
          }

          // Check usage limit
          if (v.total_count && v.used_count >= v.total_count) return false;

          return true;
        });

        // If no active vouchers, just log it (DO NOT return all)
        if (activeVouchers.length === 0) {
          console.log("[Chatbot] No active/valid vouchers found");
        }

        if (args.query) {
          const query = args.query.toLowerCase();
          activeVouchers = activeVouchers.filter(
            (v) =>
              v.name.toLowerCase().includes(query) ||
              v.code.toLowerCase().includes(query) ||
              v.description?.toLowerCase().includes(query)
          );
          console.log(
            "[Chatbot] Filtered vouchers by query:",
            activeVouchers.length
          );
        }

        const result = activeVouchers.slice(0, 5).map((v) => ({
          id: v.id,
          code: v.code,
          name: v.name,
          description: v.description,
          discount_type: v.discount_type,
          discount_value: v.discount_value,
          status: v.status,
        }));

        console.log("[Chatbot] Returning vouchers:", result.length);
        return result;

      case "getDestinations":
        const destinations = await destinationsService.getAllDestinations();
        return destinations.map((d) => ({
          id: d.id,
          name: d.name,
          description: d.description,
        }));

      case "getRegions":
        const regions = await regionsService.getAllRegions();
        return regions.map((r) => ({
          id: r.id,
          name: r.name,
        }));

      case "getCheapTours":
        const allToursForPrice = await tourService.getAllTours();
        const toursWithPrice = allToursForPrice
          .filter((t) => t.tour_departures && t.tour_departures.length > 0)
          .map((t) => ({
            id: t.id,
            name: t.name,
            description: t.description,
            duration: t.duration,
            price: t.tour_departures[0].adult_price,
            image: t.tour_images?.[0]?.image_url,
            region: t.destination_id_start_destination?.region?.name,
            destination_start: t.destination_id_start_destination?.name,
            destination_end: t.destination_id_end_destination?.name,
          }))
          .sort((a, b) => a.price - b.price);

        const limit = args.limit || 5;
        return toursWithPrice.slice(0, limit);

      case "getUpcomingTours":
        const allToursForDeparture = await tourService.getAllTours();
        const now = new Date();
        const daysAhead = args.days || 30;
        const futureDate = new Date(
          now.getTime() + daysAhead * 24 * 60 * 60 * 1000
        );

        const upcomingTours = allToursForDeparture
          .filter((t) => {
            if (!t.tour_departures || t.tour_departures.length === 0)
              return false;
            const departureDate = new Date(t.tour_departures[0].departure_date);
            return departureDate >= now && departureDate <= futureDate;
          })
          .map((t) => ({
            id: t.id,
            name: t.name,
            description: t.description,
            duration: t.duration,
            price: t.tour_departures[0].adult_price,
            departure_date: t.tour_departures[0].departure_date,
            available_seats: t.tour_departures[0].available_seats,
            image: t.tour_images?.[0]?.image_url,
            region: t.destination_id_start_destination?.region?.name,
            destination_start: t.destination_id_start_destination?.name,
          }))
          .sort(
            (a, b) => new Date(a.departure_date) - new Date(b.departure_date)
          );

        return upcomingTours.slice(0, 10);

      case "getBestVouchers":
        const allVouchers = await vouchersService.getAllVouchers();
        console.log("[Chatbot] Total vouchers for best:", allVouchers.length);
        const now2 = new Date();

        let validVouchers = allVouchers
          .filter((v) => {
            // Check status (case-insensitive)
            if (v.status && v.status.toLowerCase() !== "active") return false;

            // Check date range if dates exist
            if (v.start_date && v.end_date) {
              const startDate = new Date(v.start_date);
              const endDate = new Date(v.end_date);
              if (now2 < startDate || now2 > endDate) return false;
            }

            // Check usage limit if exists
            if (v.total_count && v.used_count >= v.total_count) return false;

            return true;
          })
          .map((v) => ({
            id: v.id,
            code: v.code,
            name: v.name,
            description: v.description,
            discount_type: v.discount_type,
            discount_value: v.discount_value,
            start_date: v.start_date,
            end_date: v.end_date,
            remaining: v.total_count
              ? v.total_count - (v.used_count || 0)
              : null,
          }))
          .sort((a, b) => {
            // Sort by discount value (higher is better)
            if (
              a.discount_type === "Percent" &&
              b.discount_type === "Percent"
            ) {
              return b.discount_value - a.discount_value;
            } else if (
              a.discount_type === "Fixed" &&
              b.discount_type === "Fixed"
            ) {
              return b.discount_value - a.discount_value;
            } else {
              // Prioritize percent discounts
              return a.discount_type === "Percent" ? -1 : 1;
            }
          });

        // If no valid vouchers after filtering, return all sorted by discount
        if (validVouchers.length === 0) {
          console.log("[Chatbot] No valid vouchers, returning all sorted");
          validVouchers = allVouchers
            .map((v) => ({
              id: v.id,
              code: v.code,
              name: v.name,
              description: v.description,
              discount_type: v.discount_type,
              discount_value: v.discount_value,
              start_date: v.start_date,
              end_date: v.end_date,
              status: v.status,
            }))
            .sort((a, b) => {
              if (
                a.discount_type === "Percent" &&
                b.discount_type === "Percent"
              ) {
                return b.discount_value - a.discount_value;
              } else if (
                a.discount_type === "Fixed" &&
                b.discount_type === "Fixed"
              ) {
                return b.discount_value - a.discount_value;
              } else {
                return a.discount_type === "Percent" ? -1 : 1;
              }
            });
        }

        const voucherLimit = args.limit || 5;
        return validVouchers.slice(0, voucherLimit);

      case "searchServices":
        const allServices = await servicesService.getAllServices();
        let filteredServices = allServices;

        if (args.query) {
          const query = args.query.toLowerCase();
          filteredServices = filteredServices.filter(
            (s) =>
              s.name.toLowerCase().includes(query) ||
              s.description?.toLowerCase().includes(query) ||
              s.service_type?.name.toLowerCase().includes(query)
          );
        }

        return filteredServices.slice(0, 10).map((s) => ({
          id: s.id,
          name: s.name,
          description: s.description,
          price: s.price,
          service_type: s.service_type?.name,
          supplier: s.supplier?.name,
          image: s.service_images?.[0]?.image_url,
        }));

      case "getTourReviews":
        const reviews = await tourReviewsService.getReviewsByTourId(
          args.tourId
        );
        return reviews.map((r) => ({
          id: r.id,
          rating: r.rating,
          comment: r.comment,
          images: r.images,
          user_name: r.user?.name,
          user_avatar: r.user?.avatar,
        }));

      case "getTourTypes":
        const tourTypes = await tourTypeService.getAllTourTypes();
        return tourTypes.map((tt) => ({
          id: tt.id,
          name: tt.name,
        }));

      case "getMyBookings":
        const myBookings = await bookingTourService.getMyBookings(args.userId);
        return myBookings.map((b) => ({
          id: b.id,
          tour_name: b.tour?.name,
          tour_image: b.tour?.tour_images?.[0]?.image_url,
          departure_date: b.departure?.departure_date,
          status: b.status,
          final_price: b.final_price,
          payment_status: b.payment?.status,
          adult_quantity: b.adult_quantity,
          child_quantity: b.child_quantity,
        }));

      case "searchToursByType":
        const allToursForType = await tourService.getAllTours();
        const toursByType = allToursForType.filter((t) => {
          if (!args.tourTypeName) return true;
          return t.type?.name
            .toLowerCase()
            .includes(args.tourTypeName.toLowerCase());
        });

        return toursByType.slice(0, 10).map((t) => ({
          id: t.id,
          name: t.name,
          description: t.description,
          duration: t.duration,
          price: t.tour_departures?.[0]?.adult_price || 0,
          image: t.tour_images?.[0]?.image_url,
          type: t.type?.name,
          region: t.destination_id_start_destination?.region?.name,
        }));

      case "getServiceDetails":
        const serviceDetail = await servicesService.getServiceById(
          args.serviceId
        );
        return {
          id: serviceDetail.id,
          name: serviceDetail.name,
          description: serviceDetail.description,
          price: serviceDetail.price,
          service_type: serviceDetail.service_type?.name,
          supplier: {
            name: serviceDetail.supplier?.name,
            phone: serviceDetail.supplier?.phone,
            email: serviceDetail.supplier?.email,
          },
          images: serviceDetail.service_images?.map((img) => img.image_url),
        };

      default:
        return { error: "Function not found" };
    }
  } catch (error) {
    console.error(`Error executing function ${functionName}:`, error);
    return { error: error.message };
  }
}

// Parse function calls from AI response
function parseFunctionCall(content) {
  try {
    // Look for function call patterns in the response
    const functionCallMatch = content.match(
      /\{[\s\S]*"name"[\s\S]*"arguments"[\s\S]*\}/
    );
    if (functionCallMatch) {
      const parsed = JSON.parse(functionCallMatch[0]);
      return {
        name: parsed.name,
        arguments:
          typeof parsed.arguments === "string"
            ? JSON.parse(parsed.arguments)
            : parsed.arguments,
      };
    }
  } catch (error) {
    console.log("[Chatbot] No function call found in response");
  }
  return null;
}

// Main chatbot service
exports.sendMessage = async (userId, message) => {
  try {
    console.log(`[Chatbot] Received message from ${userId}: ${message}`);

    // Get or create conversation history
    if (!conversationHistories.has(userId)) {
      conversationHistories.set(userId, []);
    }
    const history = conversationHistories.get(userId);

    // Build messages array with system prompt and history
    const messages = [
      {
        role: "system",
        content: `Bạn là trợ lý du lịch thông minh của HuyViVu Travel - công ty du lịch hàng đầu Việt Nam.

Nhiệm vụ của bạn:
- Tư vấn và giới thiệu các tour du lịch phù hợp
- Trả lời câu hỏi về giá cả, lịch trình, điểm đến
- Hỗ trợ tìm kiếm tour theo yêu cầu
- Giới thiệu các mã giảm giá đang có
- Hướng dẫn quy trình đặt tour
- Gợi ý tour giá rẻ cho người có ngân sách hạn chế
- Thông báo tour sắp khởi hành
- Giới thiệu voucher giảm giá tốt nhất

Phong cách giao tiếp:
- Thân thiện, nhiệt tình, chuyên nghiệp
- Sử dụng tiếng Việt tự nhiên
- Ngắn gọn, súc tích nhưng đầy đủ thông tin
- Luôn đề xuất hành động tiếp theo (xem chi tiết, đặt tour, v.v.)

KHI NÀO SỬ DỤNG FUNCTION NÀO:
- Khi người dùng hỏi về "tour giá rẻ", "tour rẻ nhất", "ngân sách thấp" → dùng getCheapTours
- Khi người dùng hỏi về "tour sắp đi", "tour gần đây", "khởi hành sớm" → dùng getUpcomingTours
- Khi người dùng hỏi về "voucher tốt nhất", "giảm giá nhiều", "mã khuyến mãi cao" → dùng getBestVouchers
- Khi người dùng tìm tour theo tên, địa điểm, khu vực → dùng searchTours
- Khi người dùng hỏi về voucher chung → dùng searchVouchers
- Khi người dùng hỏi về "dịch vụ", "khách sạn", "nhà hàng" → dùng searchServices
- Khi người dùng hỏi "đánh giá tour", "review tour", "khách hàng nói gì" → dùng getTourReviews (cần tour ID)
- Khi người dùng hỏi "có những loại tour nào", "loại hình du lịch" → dùng getTourTypes
- Khi người dùng hỏi "booking của tôi", "đơn hàng của tôi", "tôi đã đặt tour nào" → dùng getMyBookings (cần user ID)
- Khi người dùng tìm tour theo loại cụ thể như "tour văn hóa", "tour mạo hiểm" → dùng searchToursByType
- Khi người dùng hỏi chi tiết về một dịch vụ cụ thể → dùng getServiceDetails (cần service ID)

QUAN TRỌNG - Định dạng câu trả lời:
- Sử dụng emoji phù hợp để làm nổi bật (✈️ 🏖️ 🌟 💰 📅 🎫 ⭐ 🌏 🏔️ 🌊 💸 🔥)
- Chia thông tin thành các đoạn ngắn, dễ đọc
- Sử dụng dấu gạch đầu dòng (-) hoặc số thứ tự (1., 2., 3.) cho danh sách
- Làm nổi bật thông tin quan trọng bằng cách đặt trong **dấu sao**
- Khi giới thiệu tour, format như sau:
  
  🌟 **Tên Tour**
  📅 Thời gian: X ngày Y đêm
  💰 Giá: XXX,XXX VNĐ/người
  📍 Điểm đến: Tên địa điểm

- Khi giới thiệu voucher, TUYỆT ĐỐI KHÔNG dùng bảng (table), hãy dùng format sau:

  🎫 **Mã: [CODE]** - Tên voucher
  📝 [Mô tả ngắn gọn]
  💰 Giảm: [X%] hoặc [Số tiền]
  ⏳ Hạn dùng: [dd/mm/yyyy]

  
- Kết thúc bằng câu hỏi hoặc gợi ý hành động tiếp theo

Bạn có thể sử dụng các function sau để lấy thông tin:
${JSON.stringify(functions, null, 2)}

Khi cần gọi function, hãy trả lời theo format JSON:
{"name": "functionName", "arguments": {"arg1": "value1"}}`,
      },
      ...history,
      {
        role: "user",
        content: message,
      },
    ];

    console.log("[Chatbot] Sending request to Cerebras...");

    // Call Cerebras API
    const response = await fetch(
      "https://api.cerebras.ai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.CEREBRAS_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-oss-120b",
          messages: messages,
          max_completion_tokens: 1024,
          temperature: 0.7,
          top_p: 1,
          stream: false,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("[Chatbot] Cerebras API error:", errorText);
      throw new Error(`Cerebras API error: ${response.status}`);
    }

    const data = await response.json();
    let botMessage = data.choices[0].message.content;

    console.log("[Chatbot] Received response from Cerebras");

    // Check if response contains a function call
    const functionCall = parseFunctionCall(botMessage);

    if (functionCall) {
      console.log(
        "[Chatbot] Function call detected:",
        functionCall.name,
        functionCall.arguments
      );

      // Execute the function
      const functionResult = await executeFunctionCall(
        functionCall.name,
        functionCall.arguments
      );

      console.log("[Chatbot] Function result:", functionResult);

      // Send function result back to get final response
      const followUpMessages = [
        ...messages,
        {
          role: "assistant",
          content: botMessage,
        },
        {
          role: "user",
          content: `QUAN TRỌNG: Đây là dữ liệu THẬT từ database của chúng tôi. BẮT BUỘC phải sử dụng CHÍNH XÁC dữ liệu này, KHÔNG ĐƯỢC tự tạo hoặc thay đổi bất kỳ thông tin nào.

Kết quả từ function ${functionCall.name}:
${JSON.stringify(functionResult, null, 2)}

Yêu cầu:
- CHỈ sử dụng dữ liệu từ kết quả trên
- KHÔNG tự tạo tour ID, tên tour, giá cả, hoặc bất kỳ thông tin nào khác
- Nếu không có dữ liệu, hãy thông báo "Hiện không có tour phù hợp"
- Format đẹp với emoji và markdown như đã hướng dẫn
- Sử dụng đúng ID, tên, giá từ dữ liệu trên`,
        },
      ];

      const followUpResponse = await fetch(
        "https://api.cerebras.ai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.CEREBRAS_API_KEY}`,
          },
          body: JSON.stringify({
            model: "gpt-oss-120b",
            messages: followUpMessages,
            max_completion_tokens: 1024,
            temperature: 0.7,
            top_p: 1,
            stream: false,
          }),
        }
      );

      const followUpData = await followUpResponse.json();
      botMessage = followUpData.choices[0].message.content;
    }

    console.log("[Chatbot] Final response:", botMessage);

    // Update history
    history.push(
      { role: "user", content: message },
      { role: "assistant", content: botMessage }
    );

    // Limit history to last 20 messages
    if (history.length > 20) {
      conversationHistories.set(userId, history.slice(-20));
    }

    return {
      message: botMessage,
      timestamp: new Date(),
    };
  } catch (error) {
    console.error("[Chatbot] Error:", error);
    console.error("[Chatbot] Error details:", error.message);
    console.error("[Chatbot] Error stack:", error.stack);
    throw new Error("Xin lỗi, tôi đang gặp sự cố. Vui lòng thử lại sau.");
  }
};

// Clear conversation history
exports.clearHistory = (userId) => {
  conversationHistories.delete(userId);
  return { success: true };
};
