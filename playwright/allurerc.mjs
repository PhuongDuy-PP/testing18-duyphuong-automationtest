import { defineConfig } from "allure";

export default defineConfig({
  name: "Testing 18 Automation Report",
  output: "./allure-report",
  historyPath: "./allure-history.jsonl",

  plugins: {
    awesome: {
      options: {
        reportName: "Testing18 Automation Report",
        reportLanguage: "en",
        theme: "dark",
        groupBy: ["epic", "feature", "story", "severity"],
        //groupBy: ["parentSuite", "suite", "subSuite"], //group by suite
        //điểm khác biệt giữa allure 2 và allure 3 là cho phép chủ động cấu hình cách phân nhóm test qua group by theo các cấp độ khác nhau như epic, feature, story, severity. Trong khi allure 2 chỉ cho phép phân nhóm theo suite.
      },
    },
  },
});
