import {
  Card,
  Row,
  Col,
  Statistic,
  Table,
  Progress,
  Tag,
  Space,
  Typography,
  Divider,
  ConfigProvider,
  theme,
} from "antd";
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

const { Title, Text } = Typography;

function Dashboard() {
  const tableData = generateTableData();

  const columns = [
    {
      title: "Endpoint",
      dataIndex: "path",
      key: "path",
      render: (text: string) => (
        <Space>
          <Activity className="text-blue-500" size={16} />
          <Text className="font-mono text-sm">{text}</Text>
        </Space>
      ),
    },
    {
      title: "Requests",
      dataIndex: "requests",
      key: "requests",
      sorter: (a: any, b: any) =>
        Number.parseFloat(a.requests) - Number.parseFloat(b.requests),
    },
    {
      title: "Avg Response",
      dataIndex: "avgResponse",
      key: "avgResponse",
      render: (text: string) => (
        <Space>
          <Clock size={16} />
          <Text>{text}</Text>
        </Space>
      ),
    },
    {
      title: "Uptime",
      dataIndex: "uptime",
      key: "uptime",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag
          icon={
            status === "healthy" ? (
              <CheckCircle size={14} />
            ) : (
              <AlertTriangle size={14} />
            )
          }
          color={status === "healthy" ? "success" : "warning"}
        >
          {status.toUpperCase()}
        </Tag>
      ),
    },
  ];

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
      }}
    >
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-[1600px] mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Title level={2} className="!mb-2">
              ANT Design Analytics Dashboard
            </Title>
            <Text>Monitor your application performance and metrics</Text>
          </div>

          {/* Stats Cards */}
          <Row gutter={[16, 16]} className="mb-6">
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title={<span>Total Users</span>}
                  value={faker.number.int({ min: 20000, max: 50000 })}
                  precision={0}
                  valueStyle={{
                    color: "#3b82f6",
                    fontSize: "28px",
                    fontWeight: "bold",
                  }}
                  prefix={<Users size={24} />}
                  suffix={
                    <span className="text-sm">
                      <ArrowUp className="text-green-500 inline" size={16} />{" "}
                      {faker.number.float({ min: 5, max: 25, multipleOf: 0.1 })}
                      %
                    </span>
                  }
                />
                <Divider className="my-3" />
                <Text>Compared to last month</Text>
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title={<span>Revenue</span>}
                  value={faker.number.int({ min: 300000, max: 800000 })}
                  precision={2}
                  valueStyle={{
                    color: "#10b981",
                    fontSize: "28px",
                    fontWeight: "bold",
                  }}
                  prefix={<DollarSign size={24} />}
                  suffix={
                    <span className="text-sm">
                      <ArrowUp className="text-green-500 inline" size={16} />{" "}
                      {faker.number.float({ min: 2, max: 15, multipleOf: 0.1 })}
                      %
                    </span>
                  }
                />
                <Divider className="my-3" />
                <Text>Compared to last month</Text>
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title={<span>Orders</span>}
                  value={faker.number.int({ min: 10000, max: 25000 })}
                  precision={0}
                  valueStyle={{
                    color: "#f59e0b",
                    fontSize: "28px",
                    fontWeight: "bold",
                  }}
                  prefix={<ShoppingCart size={24} />}
                  suffix={
                    <span className="text-sm">
                      {faker.datatype.boolean() ? (
                        <>
                          <ArrowUp
                            className="text-green-500 inline"
                            size={16}
                          />{" "}
                          {faker.number.float({
                            min: 1,
                            max: 10,
                            multipleOf: 0.1,
                          })}
                          %
                        </>
                      ) : (
                        <>
                          <ArrowDown
                            className="text-red-500 inline"
                            size={16}
                          />{" "}
                          {faker.number.float({
                            min: 1,
                            max: 5,
                            multipleOf: 0.1,
                          })}
                          %
                        </>
                      )}
                    </span>
                  }
                />
                <Divider className="my-3" />
                <Text>Compared to last month</Text>
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title={<span>Page Views</span>}
                  value={faker.number.int({ min: 500000, max: 1200000 })}
                  precision={0}
                  valueStyle={{
                    color: "#8b5cf6",
                    fontSize: "28px",
                    fontWeight: "bold",
                  }}
                  prefix={<Eye size={24} />}
                  suffix={
                    <span className="text-sm">
                      <ArrowUp className="text-green-500 inline" size={16} />{" "}
                      {faker.number.float({
                        min: 10,
                        max: 30,
                        multipleOf: 0.1,
                      })}
                      %
                    </span>
                  }
                />
                <Divider className="my-3" />
                <Text>Compared to last month</Text>
              </Card>
            </Col>
          </Row>

          {/* Performance Metrics */}
          <Row gutter={[16, 16]} className="mb-6">
            <Col xs={24} lg={12}>
              <Card title={<span>Cache Performance</span>}>
                <Space direction="vertical" className="w-full" size="large">
                  <div>
                    <div className="flex justify-between mb-2">
                      <Text>Overall Hit Rate</Text>
                      <Text>{faker.number.int({ min: 80, max: 95 })}%</Text>
                    </div>
                    <Progress
                      percent={faker.number.int({ min: 80, max: 95 })}
                      strokeColor="#10b981"
                      showInfo={false}
                      strokeWidth={12}
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <Text>Regional Cache</Text>
                      <Text>{faker.number.int({ min: 85, max: 98 })}%</Text>
                    </div>
                    <Progress
                      percent={faker.number.int({ min: 85, max: 98 })}
                      strokeColor="#3b82f6"
                      showInfo={false}
                      strokeWidth={12}
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <Text>Global Cache</Text>
                      <Text>{faker.number.int({ min: 70, max: 85 })}%</Text>
                    </div>
                    <Progress
                      percent={faker.number.int({ min: 70, max: 85 })}
                      strokeColor="#8b5cf6"
                      showInfo={false}
                      strokeWidth={12}
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <Text>Miss Rate</Text>
                      <Text>{faker.number.int({ min: 5, max: 20 })}%</Text>
                    </div>
                    <Progress
                      percent={faker.number.int({ min: 5, max: 20 })}
                      strokeColor="#ef4444"
                      showInfo={false}
                      strokeWidth={12}
                    />
                  </div>
                </Space>
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card title={<span>System Health</span>}>
                <Space direction="vertical" className="w-full" size="large">
                  <div>
                    <div className="flex justify-between mb-2">
                      <Text>CPU Usage</Text>
                      <Text>{faker.number.int({ min: 20, max: 80 })}%</Text>
                    </div>
                    <Progress
                      percent={faker.number.int({ min: 20, max: 80 })}
                      strokeColor="#3b82f6"
                      showInfo={false}
                      strokeWidth={12}
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <Text>Memory Usage</Text>
                      <Text>{faker.number.int({ min: 40, max: 85 })}%</Text>
                    </div>
                    <Progress
                      percent={faker.number.int({ min: 40, max: 85 })}
                      strokeColor="#f59e0b"
                      showInfo={false}
                      strokeWidth={12}
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <Text>Disk Usage</Text>
                      <Text>{faker.number.int({ min: 30, max: 75 })}%</Text>
                    </div>
                    <Progress
                      percent={faker.number.int({ min: 30, max: 75 })}
                      strokeColor="#10b981"
                      showInfo={false}
                      strokeWidth={12}
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <Text>Network I/O</Text>
                      <Text>{faker.number.int({ min: 15, max: 60 })}%</Text>
                    </div>
                    <Progress
                      percent={faker.number.int({ min: 15, max: 60 })}
                      strokeColor="#8b5cf6"
                      showInfo={false}
                      strokeWidth={12}
                    />
                  </div>
                </Space>
              </Card>
            </Col>
          </Row>

          {/* Quick Stats */}
          <Row gutter={[16, 16]} className="mb-6">
            <Col xs={24} md={8}>
              <Card>
                <Statistic
                  title={<span>Active Sessions</span>}
                  value={faker.number.int({ min: 800, max: 2500 })}
                  valueStyle={{ color: "#3b82f6" }}
                  prefix={<Users size={20} />}
                />
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card>
                <Statistic
                  title={<span>Avg Response Time</span>}
                  value={faker.number.int({ min: 80, max: 250 })}
                  suffix="ms"
                  valueStyle={{ color: "#10b981" }}
                  prefix={<Clock size={20} />}
                />
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card className="">
                <Statistic
                  title={<span>Success Rate</span>}
                  value={faker.number.float({
                    min: 98.5,
                    max: 99.9,
                    multipleOf: 0.1,
                  })}
                  precision={1}
                  suffix="%"
                  valueStyle={{ color: "#10b981" }}
                  prefix={<CheckCircle size={20} />}
                />
              </Card>
            </Col>
          </Row>

          {/* Table */}
          <Card title={<span>Top API Endpoints</span>}>
            <Table
              columns={columns}
              dataSource={tableData}
              virtual={true}
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showTotal: (total) => `Total ${total} endpoints`,
              }}
            />
          </Card>
        </div>
      </div>
    </ConfigProvider>
  );
}

export default Dashboard;
