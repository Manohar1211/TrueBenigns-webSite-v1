import { lazy } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/home";
import story from "../data/ourstory.json";
import NotFound from "../pages/notfound";
const Directory = lazy(() => import("../pages/directory"));
const Information = lazy(() => import("../pages/information"));
import Editorial from "../components/editorial/editorial";
import Story from "../components/story/story";
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="blog/:slug?" element={<Editorial kind="blog" />} />
        <Route path="products" element={<Editorial kind="products" />} />
        <Route path="products/pplsync" element={<Editorial kind="detail" />} />
        <Route path="careers" element={<Editorial kind="careers" />} />
        {["services", "events", "team"].map((kind) => (
          <Route
            key={kind}
            path={kind + "/:slug?"}
            element={<Directory kind={kind} />}
          />
        ))}
        {Object.entries({
          about: "about",
          pricing: "pricing",
          faqs: "faqs",
          contact: "contact",
          "privacy-policy": "privacy",
          "terms-and-conditions": "terms",
        }).map(([path, kind]) => (
          <Route key={path} path={path} element={<Information kind={kind} />} />
        ))}
        <Route path="our-story" element={<Story />} />
        {story.chapters.map((x) => (
          <Route key={x.id} path={x.path} element={<Story chapter={x} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
