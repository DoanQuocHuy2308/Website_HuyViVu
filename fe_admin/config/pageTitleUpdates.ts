/**
 * Script to add useDocumentTitle to all manager pages
 * Run this to quickly add document title functionality to all pages
 */

// Pages that need useDocumentTitle added:
const pagesToUpdate = [
  {
    path: "tour_types/page.tsx",
    title: "Loại Tours",
    functionName: "TourTypesPage",
  },
  {
    path: "tour_schedules/page.tsx",
    title: "Lịch trình Tours",
    functionName: "TourSchedulesPage",
  },
  {
    path: "tour_departures/page.tsx",
    title: "Khởi hành Tours",
    functionName: "TourDeparturesPage",
  },
  {
    path: "tour_prices/page.tsx",
    title: "Giá Tours",
    functionName: "TourPricesPage",
  },
  {
    path: "tour_images/page.tsx",
    title: "Hình ảnh Tours",
    functionName: "TourImagesPage",
  },
  {
    path: "tour_notes/page.tsx",
    title: "Ghi chú Tours",
    functionName: "TourNotesPage",
  },
  {
    path: "tour_reviews/page.tsx",
    title: "Đánh giá Tours",
    functionName: "TourReviewsPage",
  },
];

// Instructions for manual update:
// 1. Add import: import { useDocumentTitle } from "../../../hooks/useDocumentTitle";
// 2. Add hook call at the start of component: useDocumentTitle("Page Title");

export { pagesToUpdate };
