import {
  CssVarsProvider,
  CssBaseline,
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  LinearProgress,
  Chip,
  Table,
  Sheet,
  Stack,
  Divider,
  Button,
  Select,
  Option,
} from "@mui/joy";
import {
  ArrowUp,
  ArrowDown,
  Users,
  ShoppingCart,
  DollarSign,
  Eye,
  Activity,
  Clock,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import { faker } from "@faker-js/faker";
import { generateTableData } from "./lib";
import { useState, useMemo } from "react";

function JoyDashboard() {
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

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setCurrentPage(1);
  };

  const statsData = [
    {
      title: "Total Users",
      value: faker.number.int({ min: 20000, max: 50000 }).toLocaleString(),
      icon: <Users size={24} />,
      color: "primary" as const,
      change: faker.number.float({ min: 5, max: 25, multipleOf: 0.1 }),
      isPositive: true,
    },
    {
      title: "Revenue",
      value: `$${faker.number.int({ min: 300000, max: 800000 }).toLocaleString()}`,
      icon: <DollarSign size={24} />,
      color: "success" as const,
      change: faker.number.float({ min: 2, max: 15, multipleOf: 0.1 }),
      isPositive: true,
    },
    {
      title: "Orders",
      value: faker.number.int({ min: 10000, max: 25000 }).toLocaleString(),
      icon: <ShoppingCart size={24} />,
      color: "warning" as const,
      change: faker.number.float({ min: 1, max: 10, multipleOf: 0.1 }),
      isPositive: faker.datatype.boolean(),
    },
    {
      title: "Page Views",
      value: faker.number.int({ min: 500000, max: 1200000 }).toLocaleString(),
      icon: <Eye size={24} />,
      color: "neutral" as const,
      change: faker.number.float({ min: 10, max: 30, multipleOf: 0.1 }),
      isPositive: true,
    },
  ];

  const performanceMetrics = [
    {
      label: "Overall Hit Rate",
      value: faker.number.int({ min: 80, max: 95 }),
      color: "success" as const,
    },
    {
      label: "Regional Cache",
      value: faker.number.int({ min: 85, max: 98 }),
      color: "primary" as const,
    },
    {
      label: "Global Cache",
      value: faker.number.int({ min: 70, max: 85 }),
      color: "neutral" as const,
    },
    {
      label: "Miss Rate",
      value: faker.number.int({ min: 5, max: 20 }),
      color: "danger" as const,
    },
  ];

  const systemHealth = [
    {
      label: "CPU Usage",
      value: faker.number.int({ min: 20, max: 80 }),
      color: "primary" as const,
    },
    {
      label: "Memory Usage",
      value: faker.number.int({ min: 40, max: 85 }),
      color: "warning" as const,
    },
    {
      label: "Disk Usage",
      value: faker.number.int({ min: 30, max: 75 }),
      color: "success" as const,
    },
    {
      label: "Network I/O",
      value: faker.number.int({ min: 15, max: 60 }),
      color: "neutral" as const,
    },
  ];

  const quickStats = [
    {
      title: "Active Sessions",
      value: faker.number.int({ min: 800, max: 2500 }).toLocaleString(),
      icon: <Users size={20} />,
      color: "primary" as const,
    },
    {
      title: "Avg Response Time",
      value: `${faker.number.int({ min: 80, max: 250 })}ms`,
      icon: <Clock size={20} />,
      color: "success" as const,
    },
    {
      title: "Success Rate",
      value: `${faker.number.float({ min: 98.5, max: 99.9, multipleOf: 0.1 })}%`,
      icon: <CheckCircle size={20} />,
      color: "success" as const,
    },
  ];

  return (
    <CssVarsProvider>
      <CssBaseline />
      <Box sx={{ minHeight: "100vh", bgcolor: "background.body", p: 3 }}>
        <Box sx={{ maxWidth: "1600px", mx: "auto" }}>
          {/* Header */}
          <Box sx={{ mb: 4 }}>
            <Typography level="h2" sx={{ mb: 1 }}>
              Analytics Dashboard
            </Typography>
            <Typography level="body-md" color="neutral">
              Monitor your application performance and metrics
            </Typography>
          </Box>

          {/* Stats Cards */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {statsData.map((stat, index) => (
              <Grid xs={12} sm={6} lg={3} key={index}>
                <Card>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <Box sx={{ color: `${stat.color}.500` }}>{stat.icon}</Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography level="body-sm" color="neutral">
                          {stat.title}
                        </Typography>
                        <Typography level="h3" sx={{ mb: 1 }}>
                          {stat.value}
                        </Typography>
                        <Stack direction="row" spacing={1} alignItems="center">
                          {stat.isPositive ? (
                            <ArrowUp
                              size={16}
                              style={{
                                color: "var(--joy-palette-success-500)",
                              }}
                            />
                          ) : (
                            <ArrowDown
                              size={16}
                              style={{ color: "var(--joy-palette-danger-500)" }}
                            />
                          )}
                          <Typography
                            level="body-sm"
                            color={stat.isPositive ? "success" : "danger"}
                          >
                            {stat.change}%
                          </Typography>
                        </Stack>
                        <Divider sx={{ my: 1 }} />
                        <Typography level="body-xs" color="neutral">
                          Compared to last month
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Performance Metrics */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid xs={12} lg={6}>
              <Card>
                <CardContent>
                  <Typography level="title-md" sx={{ mb: 3 }}>
                    Cache Performance
                  </Typography>
                  <Stack spacing={3}>
                    {performanceMetrics.map((metric, index) => (
                      <Box key={index}>
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          sx={{ mb: 1 }}
                        >
                          <Typography level="body-sm">
                            {metric.label}
                          </Typography>
                          <Typography level="body-sm">
                            {metric.value}%
                          </Typography>
                        </Stack>
                        <LinearProgress
                          determinate
                          value={metric.value}
                          color={metric.color}
                          size="lg"
                        />
                      </Box>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
            <Grid xs={12} lg={6}>
              <Card>
                <CardContent>
                  <Typography level="title-md" sx={{ mb: 3 }}>
                    System Health
                  </Typography>
                  <Stack spacing={3}>
                    {systemHealth.map((metric, index) => (
                      <Box key={index}>
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          sx={{ mb: 1 }}
                        >
                          <Typography level="body-sm">
                            {metric.label}
                          </Typography>
                          <Typography level="body-sm">
                            {metric.value}%
                          </Typography>
                        </Stack>
                        <LinearProgress
                          determinate
                          value={metric.value}
                          color={metric.color}
                          size="lg"
                        />
                      </Box>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Quick Stats */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {quickStats.map((stat, index) => (
              <Grid xs={12} md={4} key={index}>
                <Card>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ color: `${stat.color}.500` }}>{stat.icon}</Box>
                      <Box>
                        <Typography level="body-sm" color="neutral">
                          {stat.title}
                        </Typography>
                        <Typography level="h4" color={stat.color}>
                          {stat.value}
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Table */}
          <Card>
            <CardContent>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <Typography level="title-md">
                  API Endpoints ({fullTableData.length} total)
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Typography level="body-sm">Rows per page:</Typography>
                  <Select
                    value={pageSize}
                    onChange={(_, value) =>
                      handlePageSizeChange(value as number)
                    }
                    size="sm"
                    sx={{ minWidth: 80 }}
                  >
                    <Option value={10}>10</Option>
                    <Option value={25}>25</Option>
                    <Option value={50}>50</Option>
                    <Option value={100}>100</Option>
                  </Select>
                </Stack>
              </Stack>

              <Sheet sx={{ overflow: "auto", height: "400px" }}>
                <Table hoverRow stickyHeader>
                  <thead>
                    <tr>
                      <th>Endpoint</th>
                      <th>Requests</th>
                      <th>Avg Response</th>
                      <th>Uptime</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedData.map((row) => (
                      <tr key={row.key}>
                        <td>
                          <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                          >
                            <Activity
                              size={16}
                              style={{
                                color: "var(--joy-palette-primary-500)",
                              }}
                            />
                            <Typography level="body-sm" fontFamily="monospace">
                              {row.path}
                            </Typography>
                          </Stack>
                        </td>
                        <td>
                          <Typography level="body-sm">
                            {row.requests}
                          </Typography>
                        </td>
                        <td>
                          <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                          >
                            <Clock size={16} />
                            <Typography level="body-sm">
                              {row.avgResponse}
                            </Typography>
                          </Stack>
                        </td>
                        <td>
                          <Typography level="body-sm">{row.uptime}</Typography>
                        </td>
                        <td>
                          <Chip
                            color={
                              row.status === "healthy" ? "success" : "warning"
                            }
                            startDecorator={
                              row.status === "healthy" ? (
                                <CheckCircle size={14} />
                              ) : (
                                <AlertTriangle size={14} />
                              )
                            }
                            size="sm"
                          >
                            {row.status.toUpperCase()}
                          </Chip>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Sheet>

              {/* Pagination Controls */}
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mt: 2 }}
              >
                <Typography level="body-sm">
                  Showing {(currentPage - 1) * pageSize + 1} to{" "}
                  {Math.min(currentPage * pageSize, fullTableData.length)} of{" "}
                  {fullTableData.length} entries
                </Typography>

                <Stack direction="row" spacing={1}>
                  <Button
                    variant="outlined"
                    size="sm"
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                  >
                    Previous
                  </Button>

                  {/* Page numbers */}
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNumber;
                    if (totalPages <= 5) {
                      pageNumber = i + 1;
                    } else if (currentPage <= 3) {
                      pageNumber = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNumber = totalPages - 4 + i;
                    } else {
                      pageNumber = currentPage - 2 + i;
                    }

                    return (
                      <Button
                        key={pageNumber}
                        variant={
                          currentPage === pageNumber ? "solid" : "outlined"
                        }
                        size="sm"
                        onClick={() => handlePageChange(pageNumber)}
                      >
                        {pageNumber}
                      </Button>
                    );
                  })}

                  <Button
                    variant="outlined"
                    size="sm"
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                  >
                    Next
                  </Button>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </CssVarsProvider>
  );
}

export default JoyDashboard;
