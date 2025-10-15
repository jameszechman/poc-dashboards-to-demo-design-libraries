import type React from "react";

import { Chip } from "@progress/kendo-react-buttons";
import { Typography } from "@progress/kendo-react-common";
import { Grid, GridColumn } from "@progress/kendo-react-grid";
import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
  StackLayout,
  GridLayout,
  GridLayoutItem,
} from "@progress/kendo-react-layout";
import { ProgressBar } from "@progress/kendo-react-progressbars";
import {
  Activity,
  ArrowDown,
  ArrowUp,
  CheckCircle,
  Clock,
  DollarSign,
  Eye,
  ShoppingCart,
  Users,
} from "lucide-react";
import { faker } from "@faker-js/faker";
import { generateTableData } from "./lib";

const Statistic = ({
  title,
  value,
  prefix,
  suffix,
  valueColor,
}: {
  title: string;
  value: string | number;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  valueColor?: string;
}) => {
  return (
    <>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardBody>
        <StackLayout
          gap={3}
          align={{ horizontal: "start", vertical: "middle" }}
        >
          {prefix && (
            <Typography.p fontSize="large" style={{ color: valueColor }}>
              {prefix}
            </Typography.p>
          )}
          <Typography.h2 fontWeight="bold" style={{ color: valueColor }}>
            {typeof value === "number" ? value.toLocaleString() : value}
          </Typography.h2>
        </StackLayout>
        {suffix && <Typography.p margin="small">{suffix}</Typography.p>}
      </CardBody>
    </>
  );
};

export default function Dashboard() {
  const tableData = generateTableData();

  const EndpointCell = (props: any) => (
    <td>
      <StackLayout gap={2} align={{ horizontal: "start", vertical: "middle" }}>
        <Activity className="text-blue-500" size={16} />
        <Typography.p fontSize="small" className="font-mono">
          {props.dataItem.path}
        </Typography.p>
      </StackLayout>
    </td>
  );

  const AvgResponseCell = (props: any) => (
    <td>
      <StackLayout gap={2} align={{ horizontal: "start", vertical: "middle" }}>
        <Clock size={16} />
        <Typography.p fontSize="small">
          {props.dataItem.avgResponse}
        </Typography.p>
      </StackLayout>
    </td>
  );

  const StatusCell = (props: any) => {
    const status = props.dataItem.status;
    return (
      <td>
        <Chip
          text={status.toUpperCase()}
          icon={status === "healthy" ? "check-circle" : "exclamation-circle"}
          fillMode="solid"
          themeColor={status === "healthy" ? "success" : "warning"}
          size="small"
        />
      </td>
    );
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Typography.h2
            margin={{ bottom: 1 }}
            fontWeight="bold"
            fontSize="xlarge"
            themeColor="dark"
          >
            KendoReact Analytics Dashboard
          </Typography.h2>
          <Typography.p>
            Monitor your application performance and metrics
          </Typography.p>
        </div>

        {/* Stats Cards */}
        <GridLayout
          cols={[
            { width: "1fr" },
            { width: "1fr" },
            { width: "1fr" },
            { width: "1fr" },
          ]}
          // gap={{ rows: "10px", columns: "20px" }}
          className="gap-4 mb-6"
        >
          <GridLayoutItem colSpan={1}>
            <Card>
              <Statistic
                title="Total Users"
                value={faker.number.int({ min: 20000, max: 50000 })}
                prefix={<Users size={24} />}
                valueColor="#3b82f6"
                suffix={
                  <StackLayout
                    align={{ horizontal: "start", vertical: "middle" }}
                    gap={1}
                    className="text-sm"
                  >
                    <ArrowUp className="text-green-500" size={16} />
                    <Typography.p
                      className="text-green-500"
                      margin={{ bottom: 0 }}
                    >
                      {faker.number.float({ min: 5, max: 25, multipleOf: 0.1 })}
                      %
                    </Typography.p>
                  </StackLayout>
                }
              />
              <CardFooter>
                <Typography.p
                  fontSize="xsmall"
                  className="text-muted-foreground"
                >
                  Compared to last month
                </Typography.p>
              </CardFooter>
            </Card>
          </GridLayoutItem>
          <GridLayoutItem colSpan={1}>
            <Card>
              <Statistic
                title="Revenue"
                value={`$${faker.number.int({ min: 300000, max: 800000 }).toLocaleString()}.00`}
                prefix={<DollarSign size={24} />}
                valueColor="#10b981"
                suffix={
                  <StackLayout
                    align={{ horizontal: "start", vertical: "middle" }}
                    gap={1}
                    className="text-sm"
                  >
                    <ArrowUp className="text-green-500" size={16} />
                    <Typography.p
                      className="text-green-500"
                      margin={{ bottom: 0 }}
                    >
                      {faker.number.float({ min: 2, max: 15, multipleOf: 0.1 })}
                      %
                    </Typography.p>
                  </StackLayout>
                }
              />
              <CardFooter>
                <Typography.p
                  fontSize="xsmall"
                  className="text-muted-foreground"
                >
                  Compared to last month
                </Typography.p>
              </CardFooter>
            </Card>
          </GridLayoutItem>
          <GridLayoutItem colSpan={1}>
            <Card>
              <Statistic
                title="Orders"
                value={faker.number.int({ min: 10000, max: 25000 })}
                prefix={<ShoppingCart size={24} />}
                valueColor="#f59e0b"
                suffix={
                  <StackLayout
                    align={{ horizontal: "start", vertical: "middle" }}
                    gap={1}
                    className="text-sm"
                  >
                    {faker.datatype.boolean() ? (
                      <>
                        <ArrowUp className="text-green-500" size={16} />
                        <Typography.p
                          className="text-green-500"
                          margin={{ bottom: 0 }}
                        >
                          {faker.number.float({
                            min: 1,
                            max: 10,
                            multipleOf: 0.1,
                          })}
                          %
                        </Typography.p>
                      </>
                    ) : (
                      <>
                        <ArrowDown className="text-red-500" size={16} />
                        <Typography.p
                          className="text-red-500"
                          margin={{ bottom: 0 }}
                        >
                          {faker.number.float({
                            min: 1,
                            max: 5,
                            multipleOf: 0.1,
                          })}
                          %
                        </Typography.p>
                      </>
                    )}
                  </StackLayout>
                }
              />
              <CardFooter>
                <Typography.p
                  fontSize="xsmall"
                  className="text-muted-foreground"
                >
                  Compared to last month
                </Typography.p>
              </CardFooter>
            </Card>
          </GridLayoutItem>
          <GridLayoutItem colSpan={1}>
            <Card>
              <Statistic
                title="Page Views"
                value={faker.number.int({ min: 500000, max: 1200000 })}
                prefix={<Eye size={24} />}
                valueColor="#8b5cf6"
                suffix={
                  <StackLayout
                    align={{ horizontal: "start", vertical: "middle" }}
                    gap={1}
                    className="text-sm"
                  >
                    <ArrowUp className="text-green-500" size={16} />
                    <Typography.p
                      className="text-green-500"
                      margin={{ bottom: 0 }}
                    >
                      {faker.number.float({
                        min: 10,
                        max: 30,
                        multipleOf: 0.1,
                      })}
                      %
                    </Typography.p>
                  </StackLayout>
                }
              />
              <CardFooter>
                <Typography.p
                  fontSize="xsmall"
                  className="text-muted-foreground"
                >
                  Compared to last month
                </Typography.p>
              </CardFooter>
            </Card>
          </GridLayoutItem>
        </GridLayout>

        {/* Performance Metrics */}
        <GridLayout
          cols={[{ width: "1fr" }, { width: "1fr" }]}
          className="gap-4 mb-6"
        >
          <GridLayoutItem colSpan={1}>
            <Card>
              <CardHeader>
                <CardTitle>Cache Performance</CardTitle>
              </CardHeader>
              <CardBody>
                <StackLayout orientation="vertical" gap={4}>
                  <div>
                    <div className="flex justify-between">
                      <Typography.p className="text-muted-foreground">
                        Overall Hit Rate
                      </Typography.p>
                      <Typography.p
                        fontSize="large"
                        fontWeight="bold"
                        className="font-semibold"
                      >
                        {faker.number.int({ min: 80, max: 95 })}%
                      </Typography.p>
                    </div>
                    <ProgressBar
                      value={faker.number.int({ min: 80, max: 95 })}
                      className="k-progressbar-success"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between">
                      <Typography.p className="text-muted-foreground">
                        Regional Cache
                      </Typography.p>
                      <Typography.p
                        fontSize="large"
                        fontWeight="bold"
                        className="font-semibold"
                      >
                        {faker.number.int({ min: 85, max: 98 })}%
                      </Typography.p>
                    </div>
                    <ProgressBar
                      value={faker.number.int({ min: 85, max: 98 })}
                      className="k-progressbar-info"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between">
                      <Typography.p className="text-muted-foreground">
                        Global Cache
                      </Typography.p>
                      <Typography.p
                        fontSize="large"
                        fontWeight="bold"
                        className="font-semibold"
                      >
                        {faker.number.int({ min: 70, max: 85 })}%
                      </Typography.p>
                    </div>
                    <ProgressBar
                      value={faker.number.int({ min: 70, max: 85 })}
                      className="k-progressbar-primary"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between">
                      <Typography.p className="text-muted-foreground">
                        Miss Rate
                      </Typography.p>
                      <Typography.p
                        fontSize="large"
                        fontWeight="bold"
                        className="font-semibold"
                      >
                        {faker.number.int({ min: 5, max: 20 })}%
                      </Typography.p>
                    </div>
                    <ProgressBar
                      value={faker.number.int({ min: 5, max: 20 })}
                      className="k-progressbar-error"
                    />
                  </div>
                </StackLayout>
              </CardBody>
            </Card>
          </GridLayoutItem>
          <GridLayoutItem colSpan={1}>
            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
              </CardHeader>
              <CardBody>
                <StackLayout orientation="vertical" gap={4}>
                  <div>
                    <div className="flex justify-between">
                      <Typography.p className="text-muted-foreground">
                        CPU Usage
                      </Typography.p>
                      <Typography.p
                        fontSize="large"
                        fontWeight="bold"
                        className="font-semibold"
                      >
                        {faker.number.int({ min: 20, max: 80 })}%
                      </Typography.p>
                    </div>
                    <ProgressBar
                      value={faker.number.int({ min: 20, max: 80 })}
                      className="k-progressbar-info"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between">
                      <Typography.p className="text-muted-foreground">
                        Memory Usage
                      </Typography.p>
                      <Typography.p
                        fontSize="large"
                        fontWeight="bold"
                        className="font-semibold"
                      >
                        {faker.number.int({ min: 40, max: 85 })}%
                      </Typography.p>
                    </div>
                    <ProgressBar
                      value={faker.number.int({ min: 40, max: 85 })}
                      className="k-progressbar-warning"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between">
                      <Typography.p className="text-muted-foreground">
                        Disk Usage
                      </Typography.p>
                      <Typography.p
                        fontSize="large"
                        fontWeight="bold"
                        className="font-semibold"
                      >
                        {faker.number.int({ min: 30, max: 75 })}%
                      </Typography.p>
                    </div>
                    <ProgressBar
                      value={faker.number.int({ min: 30, max: 75 })}
                      className="k-progressbar-success"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between">
                      <Typography.p className="text-muted-foreground">
                        Network I/O
                      </Typography.p>
                      <Typography.p
                        fontSize="large"
                        fontWeight="bold"
                        className="font-semibold"
                      >
                        {faker.number.int({ min: 15, max: 60 })}%
                      </Typography.p>
                    </div>
                    <ProgressBar
                      value={faker.number.int({ min: 15, max: 60 })}
                      className="k-progressbar-primary"
                    />
                  </div>
                </StackLayout>
              </CardBody>
            </Card>
          </GridLayoutItem>
        </GridLayout>

        {/* Quick Stats */}
        <GridLayout
          cols={[{ width: "1fr" }, { width: "1fr" }, { width: "1fr" }]}
          className="gap-4 mb-6"
        >
          <GridLayoutItem colSpan={1}>
            <Card>
              <Statistic
                title="Active Sessions"
                value={faker.number.int({ min: 800, max: 2500 })}
                prefix={<Users size={20} />}
                valueColor="#3b82f6"
              />
            </Card>
          </GridLayoutItem>
          <GridLayoutItem colSpan={1}>
            <Card>
              <Statistic
                title="Avg Response Time"
                value={`${faker.number.int({ min: 80, max: 250 })}ms`}
                prefix={<Clock size={20} />}
                valueColor="#10b981"
              />
            </Card>
          </GridLayoutItem>
          <GridLayoutItem colSpan={1}>
            <Card>
              <Statistic
                title="Success Rate"
                value={`${faker.number.float({ min: 98.5, max: 99.9, multipleOf: 0.1 })}%`}
                prefix={<CheckCircle size={20} />}
                valueColor="#10b981"
              />
            </Card>
          </GridLayoutItem>
        </GridLayout>

        {/* Table */}
        <Card>
          <CardHeader>
            <CardTitle>Top API Endpoints</CardTitle>
          </CardHeader>
          <CardBody>
            <Grid
              data={tableData}
              pageable={{
                buttonCount: 5,
                info: true,
                type: "numeric",
                pageSizes: [10, 25, 50],
                previousNext: true,
              }}
              sortable={true}
              style={{
                height: "400px",
              }}
            >
              <GridColumn
                field="path"
                title="Endpoint"
                cells={{ data: EndpointCell }}
              />
              <GridColumn field="requests" title="Requests" />
              <GridColumn
                field="avgResponse"
                title="Avg Response"
                cells={{ data: AvgResponseCell }}
              />
              <GridColumn field="uptime" title="Uptime" />
              <GridColumn
                field="status"
                title="Status"
                cells={{ data: StatusCell }}
              />
            </Grid>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
