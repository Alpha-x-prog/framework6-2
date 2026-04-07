export default {
  name: "Report",
  requires: ["Core", "Validation"],
  register(container) {
    container.addSingleton("action.report", () => {
      const storage = container.get("storage");
      return {
        title: "Формирование отчёта",
        async execute() {
          const items = storage.all();
          console.log(`Отчёт: ${items.length} записей — ${items.join(", ")}`);
        }
      };
    });
  },
  async init(container) {}
};


//action.report — берёт из storage и выводит отчёт