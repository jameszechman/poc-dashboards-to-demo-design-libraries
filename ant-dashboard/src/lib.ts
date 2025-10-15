import { faker } from "@faker-js/faker";
export const generateTableData = () => {
  const endpoints = [
    "users",
    "products",
    "orders",
    "analytics",
    "auth",
    "payments",
    "notifications",
    "search",
    "inventory",
    "reports",
    "files",
    "chat",
    "settings",
    "dashboard",
    "webhooks",
    "customers",
    "billing",
    "support",
    "metrics",
    "logs",
    "cache",
    "sessions",
    "uploads",
    "downloads",
  ];

  return Array.from({ length: 1000 }, (_, index) => {
    const requests = faker.number.int({ min: 1000, max: 100000 });
    const avgResponse = faker.number.int({ min: 25, max: 1000 });
    const uptime = faker.number.float({
      min: 95,
      max: 99.9,
      multipleOf: 0.1,
    });
    const status = uptime > 98 ? "healthy" : "warning";

    return {
      key: (index + 1).toString(),
      path: `/api/${endpoints[index % endpoints.length]}`,
      requests:
        requests > 1000
          ? `${(requests / 1000).toFixed(1)}K`
          : requests.toString(),
      avgResponse: `${avgResponse}ms`,
      status,
      uptime: `${uptime}%`,
    };
  });
};
