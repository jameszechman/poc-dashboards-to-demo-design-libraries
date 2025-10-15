import {
  Card,
  Grid,
  Text,
  Table,
  Progress,
  Badge,
  Group,
  Stack,
  Title,
  Divider,
  MantineProvider,
  createTheme,
  Box,
  Flex,
  Pagination,
  Select,
} from "@mantine/core";
import {
  IconArrowUp,
  IconArrowDown,
  IconUsers,
  IconShoppingCart,
  IconCurrencyDollar,
  IconEye,
  IconActivity,
  IconClock,
  IconCircleCheck,
  IconAlertTriangle,
} from "@tabler/icons-react";
import { faker } from "@faker-js/faker";
import { generateTableData } from "./lib";
import { useState, useMemo } from "react";

const theme = createTheme({
  primaryColor: "blue",
});

function DashboardMantine() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);

  const fullTableData = useMemo(() => generateTableData(), []);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return fullTableData.slice(startIndex, endIndex);
  }, [fullTableData, currentPage, pageSize]);

  const totalPages = Math.ceil(fullTableData.length / pageSize);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePageSizeChange = (value: string | null) => {
    if (value) {
      setPageSize(parseInt(value));
      setCurrentPage(1);
    }
  };

  const StatCard = ({
    title,
    value,
    icon,
    color,
    trend,
    trendValue,
  }: {
    title: string;
    value: number;
    icon: React.ReactNode;
    color: string;
    trend: "up" | "down";
    trendValue: number;
  }) => (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Group justify="space-between" mb="md">
        <Text size="sm" c="dimmed">
          {title}
        </Text>
        {icon}
      </Group>
      <Text size="xl" fw={700} c={color}>
        {title === "Revenue"
          ? `$${value.toLocaleString()}`
          : value.toLocaleString()}
      </Text>
      <Group gap="xs" mt="sm">
        {trend === "up" ? (
          <IconArrowUp size={16} color="green" />
        ) : (
          <IconArrowDown size={16} color="red" />
        )}
        <Text size="sm" c={trend === "up" ? "green" : "red"}>
          {trendValue}%
        </Text>
      </Group>
      <Divider my="sm" />
      <Text size="xs" c="dimmed">
        Compared to last month
      </Text>
    </Card>
  );

  const ProgressCard = ({
    title,
    value,
    color,
  }: {
    title: string;
    value: number;
    color: string;
  }) => (
    <Box mb="md">
      <Flex justify="space-between" mb="xs">
        <Text size="sm">{title}</Text>
        <Text size="sm">{value}%</Text>
      </Flex>
      <Progress value={value} color={color} size="lg" />
    </Box>
  );

  return (
    <MantineProvider theme={theme}>
      <Box
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--mantine-color-gray-0)",
        }}
        p="xl"
      >
        <Box style={{ maxWidth: "1600px", margin: "0 auto" }}>
          {/* Header */}
          <Box mb="xl">
            <Title order={2} mb="xs">
              Analytics Dashboard
            </Title>
            <Text c="dimmed">
              Monitor your application performance and metrics
            </Text>
          </Box>

          {/* Stats Cards */}
          <Grid mb="xl">
            <Grid.Col span={{ xs: 12, sm: 6, lg: 3 }}>
              <StatCard
                title="Total Users"
                value={faker.number.int({ min: 20000, max: 50000 })}
                icon={<IconUsers size={24} color="blue" />}
                color="blue"
                trend="up"
                trendValue={faker.number.float({
                  min: 5,
                  max: 25,
                  multipleOf: 0.1,
                })}
              />
            </Grid.Col>
            <Grid.Col span={{ xs: 12, sm: 6, lg: 3 }}>
              <StatCard
                title="Revenue"
                value={faker.number.int({ min: 300000, max: 800000 })}
                icon={<IconCurrencyDollar size={24} color="green" />}
                color="green"
                trend="up"
                trendValue={faker.number.float({
                  min: 2,
                  max: 15,
                  multipleOf: 0.1,
                })}
              />
            </Grid.Col>
            <Grid.Col span={{ xs: 12, sm: 6, lg: 3 }}>
              <StatCard
                title="Orders"
                value={faker.number.int({ min: 10000, max: 25000 })}
                icon={<IconShoppingCart size={24} color="orange" />}
                color="orange"
                trend={faker.datatype.boolean() ? "up" : "down"}
                trendValue={faker.number.float({
                  min: 1,
                  max: faker.datatype.boolean() ? 10 : 5,
                  multipleOf: 0.1,
                })}
              />
            </Grid.Col>
            <Grid.Col span={{ xs: 12, sm: 6, lg: 3 }}>
              <StatCard
                title="Page Views"
                value={faker.number.int({ min: 500000, max: 1200000 })}
                icon={<IconEye size={24} color="violet" />}
                color="violet"
                trend="up"
                trendValue={faker.number.float({
                  min: 10,
                  max: 30,
                  multipleOf: 0.1,
                })}
              />
            </Grid.Col>
          </Grid>

          {/* Performance Metrics */}
          <Grid mb="xl">
            <Grid.Col span={{ xs: 12, lg: 6 }}>
              <Card shadow="sm" padding="lg" radius="md" withBorder>
                <Title order={4} mb="lg">
                  Cache Performance
                </Title>
                <Stack gap="lg">
                  <ProgressCard
                    title="Overall Hit Rate"
                    value={faker.number.int({ min: 80, max: 95 })}
                    color="green"
                  />
                  <ProgressCard
                    title="Regional Cache"
                    value={faker.number.int({ min: 85, max: 98 })}
                    color="blue"
                  />
                  <ProgressCard
                    title="Global Cache"
                    value={faker.number.int({ min: 70, max: 85 })}
                    color="violet"
                  />
                  <ProgressCard
                    title="Miss Rate"
                    value={faker.number.int({ min: 5, max: 20 })}
                    color="red"
                  />
                </Stack>
              </Card>
            </Grid.Col>
            <Grid.Col span={{ xs: 12, lg: 6 }}>
              <Card shadow="sm" padding="lg" radius="md" withBorder>
                <Title order={4} mb="lg">
                  System Health
                </Title>
                <Stack gap="lg">
                  <ProgressCard
                    title="CPU Usage"
                    value={faker.number.int({ min: 20, max: 80 })}
                    color="blue"
                  />
                  <ProgressCard
                    title="Memory Usage"
                    value={faker.number.int({ min: 40, max: 85 })}
                    color="orange"
                  />
                  <ProgressCard
                    title="Disk Usage"
                    value={faker.number.int({ min: 30, max: 75 })}
                    color="green"
                  />
                  <ProgressCard
                    title="Network I/O"
                    value={faker.number.int({ min: 15, max: 60 })}
                    color="violet"
                  />
                </Stack>
              </Card>
            </Grid.Col>
          </Grid>

          {/* Quick Stats */}
          <Grid mb="xl">
            <Grid.Col span={{ xs: 12, md: 4 }}>
              <Card shadow="sm" padding="lg" radius="md" withBorder>
                <Group justify="space-between" mb="md">
                  <Text size="sm" c="dimmed">
                    Active Sessions
                  </Text>
                  <IconUsers size={20} color="blue" />
                </Group>
                <Text size="xl" fw={700} c="blue">
                  {faker.number.int({ min: 800, max: 2500 }).toLocaleString()}
                </Text>
              </Card>
            </Grid.Col>
            <Grid.Col span={{ xs: 12, md: 4 }}>
              <Card shadow="sm" padding="lg" radius="md" withBorder>
                <Group justify="space-between" mb="md">
                  <Text size="sm" c="dimmed">
                    Avg Response Time
                  </Text>
                  <IconClock size={20} color="green" />
                </Group>
                <Text size="xl" fw={700} c="green">
                  {faker.number.int({ min: 80, max: 250 })}ms
                </Text>
              </Card>
            </Grid.Col>
            <Grid.Col span={{ xs: 12, md: 4 }}>
              <Card shadow="sm" padding="lg" radius="md" withBorder>
                <Group justify="space-between" mb="md">
                  <Text size="sm" c="dimmed">
                    Success Rate
                  </Text>
                  <IconCircleCheck size={20} color="green" />
                </Group>
                <Text size="xl" fw={700} c="green">
                  {faker.number.float({
                    min: 98.5,
                    max: 99.9,
                    multipleOf: 0.1,
                  })}
                  %
                </Text>
              </Card>
            </Grid.Col>
          </Grid>

          {/* Table */}
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Group justify="space-between" mb="lg">
              <Title order={4}>
                API Endpoints ({fullTableData.length} total)
              </Title>
              <Group gap="sm">
                <Text size="sm">Rows per page:</Text>
                <Select
                  value={pageSize.toString()}
                  onChange={handlePageSizeChange}
                  data={[
                    { value: "10", label: "10" },
                    { value: "25", label: "25" },
                    { value: "50", label: "50" },
                    { value: "100", label: "100" },
                  ]}
                  size="sm"
                  w={80}
                />
              </Group>
            </Group>
            <Table.ScrollContainer minWidth={800}>
              <Table verticalSpacing="sm" striped highlightOnHover>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Endpoint</Table.Th>
                    <Table.Th>Requests</Table.Th>
                    <Table.Th>Avg Response</Table.Th>
                    <Table.Th>Uptime</Table.Th>
                    <Table.Th>Status</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {paginatedData.map((item) => (
                    <Table.Tr key={item.key}>
                      <Table.Td>
                        <Group gap="xs">
                          <IconActivity size={16} color="blue" />
                          <Text ff="monospace" size="sm">
                            {item.path}
                          </Text>
                        </Group>
                      </Table.Td>
                      <Table.Td>{item.requests}</Table.Td>
                      <Table.Td>
                        <Group gap="xs">
                          <IconClock size={16} />
                          <Text size="sm">{item.avgResponse}</Text>
                        </Group>
                      </Table.Td>
                      <Table.Td>{item.uptime}</Table.Td>
                      <Table.Td>
                        <Badge
                          color={item.status === "healthy" ? "green" : "yellow"}
                          leftSection={
                            item.status === "healthy" ? (
                              <IconCircleCheck size={14} />
                            ) : (
                              <IconAlertTriangle size={14} />
                            )
                          }
                        >
                          {item.status.toUpperCase()}
                        </Badge>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>

            {/* Pagination Controls */}
            <Group justify="space-between" mt="lg">
              <Text size="sm" c="dimmed">
                Showing {(currentPage - 1) * pageSize + 1} to{" "}
                {Math.min(currentPage * pageSize, fullTableData.length)} of{" "}
                {fullTableData.length} entries
              </Text>
              <Pagination
                value={currentPage}
                onChange={handlePageChange}
                total={totalPages}
                size="sm"
                withEdges
                siblings={2}
              />
            </Group>
          </Card>
        </Box>
      </Box>
    </MantineProvider>
  );
}

export default DashboardMantine;
