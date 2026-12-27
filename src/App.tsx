import { useState, useRef, useCallback } from "react";
import {
	App as AntdApp,
	Button,
	ConfigProvider,
	DatePicker,
	Drawer,
	Dropdown,
	Form,
	Input,
	Menu,
	Modal,
	Popconfirm,
	Popover,
	Select,
	Slider,
	Space,
	Switch,
	Segmented,
	Rate,
	Tag,
	Tooltip,
	Tree,
	Typography,
	message,
} from "antd";
import type { MenuProps } from "antd";
import {
	ExclamationCircleOutlined,
	InfoCircleOutlined,
	QuestionCircleOutlined,
	ClockCircleOutlined,
	UserOutlined,
} from "@ant-design/icons";
import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css";
import "./styles.css";

type HostBridgeProps = {
	api: {
		theme: "light" | "dark";
		locale?: "zh-CN" | "en-US";
		navigate: (to: string) => void;
		event: {
			on: (event: string, handler: (data?: unknown) => void) => void;
			off: (event: string, handler: (data?: unknown) => void) => void;
			emit: (event: string, data?: unknown) => void;
		};
		storage?: {
			get: (key: string) => Promise<string | null>;
			set: (key: string, value: string) => Promise<void>;
			remove: (key: string) => Promise<void>;
		};
	};
};

type PluginComponentProps = {
	plugin: {
		id: string;
		name?: string;
		version: string;
		description?: string;
		routePath?: string;
	};
	api: HostBridgeProps["api"] & Record<string, unknown>;
};

type DrawerPlacement = "left" | "right" | "top" | "bottom";

type DrawerConfig = {
	title: string;
	placement: DrawerPlacement;
	width?: number;
	height?: number;
	content: React.ReactNode;
};

export function App({ api, plugin }: PluginComponentProps) {
	const rootRef = useRef<HTMLDivElement>(null);
	const [drawerOpen, setDrawerOpen] = useState(false);
	const [drawerConfig, setDrawerConfig] = useState<DrawerConfig>({
		title: "",
		placement: "right",
		content: null,
	});
	const [messageApi, messageContextHolder] = message.useMessage();
	const [modal, modalContextHolder] = Modal.useModal();
	const [modalOpen, setModalOpen] = useState(false);

	const [popoverOpen, setPopoverOpen] = useState(false);
	const [selectedValue, setSelectedValue] = useState<string>();
	const [sliderValue, setSliderValue] = useState(30);
	const [rateValue, setRateValue] = useState(3);
	const [switchOn, setSwitchOn] = useState(true);
	const [segmentedValue, setSegmentedValue] = useState("daily");

	const openDrawer = (
		config: Omit<DrawerConfig, "content"> & { content?: React.ReactNode },
	) => {
		setDrawerConfig({
			title: config.title,
			placement: config.placement,
			width: config.width,
			height: config.height,
			content: config.content ?? null,
		});
		setDrawerOpen(true);
	};

	const closeDrawer = () => {
		setDrawerOpen(false);
	};

	const showModal = useCallback(
		(type: string, config: Record<string, unknown>) => {
			const common = {
				...config,
			};
			switch (type) {
				case "info":
					modal.info(common);
					break;
				case "warning":
					modal.warning(common);
					break;
				case "success":
					modal.success(common);
					break;
				case "error":
					modal.error(common);
					break;
				case "confirm":
					modal.confirm(common);
					break;
			}
		},
		[modal],
	);

	const popoverContent = (
		<div className="remote-react-popover">
			<h3 style={{ margin: 0, marginBottom: 8, fontWeight: 600 }}>
				Popover 标题
			</h3>
			<p style={{ margin: 0 }}>
				这是一个 Popover 气泡内容，用于测试悬浮组件样式隔离。
			</p>
		</div>
	);

	const tooltipContent = "这是一个 Tooltip 提示文字，用于测试样式隔离";

	const menuItems: MenuProps["items"] = [
		{
			key: "1",
			label: "菜单项 1",
			children: [
				{ key: "1-1", label: "子菜单项 1-1" },
				{ key: "1-2", label: "子菜单项 1-2" },
			],
		},
		{
			key: "2",
			label: "菜单项 2",
			children: [
				{ key: "2-1", label: "子菜单项 2-1" },
				{ key: "2-2", label: "子菜单项 2-2" },
			],
		},
	];

	const treeData = [
		{
			title: "父节点 1",
			key: "0-0",
			children: [
				{ title: "子节点 1-1", key: "0-0-0" },
				{ title: "子节点 1-2", key: "0-0-1" },
			],
		},
		{
			title: "父节点 2",
			key: "0-1",
			children: [
				{ title: "子节点 2-1", key: "0-1-0" },
				{ title: "子节点 2-2", key: "0-1-1" },
			],
		},
	];

	const selectOptions = [
		{ value: "apple", label: "🍎 Apple" },
		{ value: "banana", label: "🍌 Banana" },
		{ value: "cherry", label: "🍒 Cherry" },
		{ value: "date", label: "🌴 Date" },
		{ value: "elderberry", label: "🫐 Elderberry" },
		{ value: "fig", label: "🍑 Fig" },
		{ value: "grape", label: "🍇 Grape" },
		{ value: "honeydew", label: "🍈 Honeydew" },
	];

	const { Title, Text } = Typography;

	return (
		<ConfigProvider
			theme={{
				token: {
					colorPrimary: "#14b8a6",
					borderRadius: 8,
					colorText: "var(--textcolor)",
				},
			}}
		>
			<div ref={rootRef} className="h-full bg-theme-background text-textcolor">
				<AntdApp className="h-full">
					{messageContextHolder}
					{modalContextHolder}
					<SimpleBar
						className="remote-react-scrollbar"
						style={{ height: "100%", maxHeight: "calc(100vh - 64px)" }}
						aria-label="Main scroll area"
					>
						<div
							className={`plugin-${plugin.id} remote-react-root rounded-md p-3 bg-theme-background text-textcolor`}
							style={{
								minHeight: "100%",
								fontFamily: "ui-sans-serif, system-ui, sans-serif",
							}}
						>
							{/* 标题区域 */}
							<div className="flex items-center justify-between rounded-lg border border-theme/10 text-textcolor p-3">
								<div>
									<Title level={4} style={{ margin: 0}}>
										{plugin.name || "Remote React Plugin"}
									</Title>
									<span className="text-teal-500">plugin={plugin.id}</span>
									<span> · v{plugin.version} · </span>
									<span>
										locale={api.locale} · theme={api.theme}
									</span>
								</div>
								<Tag color="teal" className="text-teal-500! bg-teal-500/10!">
									Running
								</Tag>
							</div>

							{/* Button 按钮 */}
							<section className="mt-4">
								<Title level={5}>Button 按钮</Title>
								<Space wrap>
									<Button type="primary">主要按钮</Button>
									<Button>默认按钮</Button>
									<Button type="dashed">虚线按钮</Button>
									<Button type="text">文本按钮</Button>
									<Button danger>危险按钮</Button>
									<Button type="primary" danger>
										主要危险
									</Button>
									<Button icon={<InfoCircleOutlined />}>信息按钮</Button>
									<Button loading>加载中</Button>
									<Button disabled>禁用按钮</Button>
									<Button block>块级按钮</Button>
								</Space>
							</section>

							{/* Tooltip 提示 */}
							<section className="mt-6">
								<Title level={5}>Tooltip 文字提示</Title>
								<Space wrap>
									<Tooltip title={tooltipContent}>
										<Button>鼠标悬浮显示 Tooltip</Button>
									</Tooltip>
									<Tooltip title="这是 Tooltip 提示" placement="top">
										<Button>上方</Button>
									</Tooltip>
									<Tooltip title="这是 Tooltip 提示" placement="bottom">
										<Button>下方</Button>
									</Tooltip>
									<Tooltip title="这是 Tooltip 提示" placement="left">
										<Button>左方</Button>
									</Tooltip>
									<Tooltip title="这是 Tooltip 提示" placement="right">
										<Button>右方</Button>
									</Tooltip>
									<Tooltip title={tooltipContent}>
										<span style={{ padding: 4 }}> 文字也可以触发 Tooltip </span>
									</Tooltip>
								</Space>
							</section>

							{/* Popover 气泡卡片 */}
							<section className="mt-6">
								<Title level={5}>Popover 气泡卡片</Title>
								<Space wrap>
									<Popover
										content={popoverContent}
										title="Popover 标题"
										trigger="click"
									>
										<Button>点击触发</Button>
									</Popover>
									<Popover
										content={popoverContent}
										title="悬浮显示"
										trigger="hover"
									>
										<Button>悬浮触发</Button>
									</Popover>
									<Popover
										content={popoverContent}
										title="聚焦显示"
										trigger="focus"
									>
										<Button>聚焦触发</Button>
									</Popover>
									<Popover
										content={popoverContent}
										title="手动触发"
										open={popoverOpen}
										onOpenChange={setPopoverOpen}
									>
										<Button onClick={() => setPopoverOpen(!popoverOpen)}>
											手动控制
										</Button>
									</Popover>
									<Popover
										content={popoverContent}
										title="位置示例"
										placement="topRight"
									>
										<Button>右上角</Button>
									</Popover>
								</Space>
							</section>

							{/* Modal 弹窗 */}
							<section className="mt-6">
								<Title level={5}>Modal 对话框</Title>
								<Space wrap>
									<Button
										onClick={() => {
											setModalOpen(true);
										}}
									>
										Modal base
									</Button>
									<Button
										onClick={() => {
											showModal("info", {
												title: "信息提示",
												content: "这是一条信息提示内容。",
											});
										}}
									>
										Modal.info
									</Button>
									<Button
										danger
										onClick={() => {
											showModal("warning", {
												title: "警告",
												content: "此操作不可逆，请谨慎操作！",
											});
										}}
									>
										Modal.warning
									</Button>
									<Button
										type="primary"
										onClick={() => {
											showModal("success", {
												title: "成功",
												content: "操作已成功完成。",
											});
										}}
									>
										Modal.success
									</Button>
									<Button
										onClick={() => {
											showModal("error", {
												title: "错误",
												content: "发生了一个错误。",
											});
										}}
									>
										Modal.error
									</Button>
									<Button
										onClick={() => {
											showModal("confirm", {
												title: "确认操作",
												content: "确定要执行此操作吗？",
												onOk: () => messageApi.success("已确认操作"),
											});
										}}
									>
										Modal.confirm
									</Button>
									<Button
										onClick={() => {
											showModal("info", {
												title: "Modal.show 标题",
												content: (
													<div>
														<p>这是类似 Modal.show 打开的弹窗</p>
														<p>支持自定义内容</p>
													</div>
												),
											});
										}}
									>
										Modal.show
									</Button>
									<Button
										onClick={() => {
											showModal("confirm", {
												title: "异步确认",
												content: "点击确定后模拟异步操作。",
												onOk: async () => {
													await new Promise((r) => setTimeout(r, 1000));
													messageApi.success("异步操作完成");
												},
											});
										}}
									>
										Modal.async
									</Button>
									<Button
										onClick={() => {
											showModal("info", {
												title: "可选确认",
												content: "请使用 Modal.confirm 替代 Modal.checkable",
											});
										}}
									>
										Modal.checkable
									</Button>
									<Button
										onClick={() => {
											Modal.config({
												rootPrefixCls: "custom-modal",
											});
											messageApi.info("已配置 Modal.rootPrefixCls");
										}}
									>
										Modal.config
									</Button>
									<Button
										type="primary"
										danger
										onClick={() => {
											showModal("confirm", {
												title: "删除确认",
												icon: <ExclamationCircleOutlined />,
												content: "确定要删除吗？此操作不可恢复。",
												okText: "删除",
												cancelText: "取消",
											});
										}}
									>
										删除确认
									</Button>
									<Button
										onClick={() => {
											showModal("info", {
												title: "自定义底部",
												content: "这个弹窗有自定义的底部按钮区域。",
												footer: (
													<div>
														<Button onClick={() => {}}>关闭</Button>
														<Button
															type="primary"
															style={{ marginLeft: 8 }}
															onClick={() => {
																messageApi.success("已确认");
															}}
														>
															确认
														</Button>
													</div>
												),
											});
										}}
									>
										自定义底部
									</Button>
									<Button
										onClick={() => {
											showModal("info", {
												title: "居中弹窗",
												content: "这是一个居中显示的 Modal 弹窗。",
												centered: true,
											});
										}}
									>
										居中显示
									</Button>
									<Button
										onClick={() => {
											showModal("info", {
												title: "自定义宽度",
												content: "这是一个 800px 宽度的弹窗。",
												width: 800,
											});
										}}
									>
										自定义宽度
									</Button>
								</Space>
							</section>

							{/* Drawer 抽屉 */}
							<section className="mt-6">
								<Title level={5}>Drawer 抽屉</Title>
								<Space wrap>
									<Button
										type="primary"
										onClick={() =>
											openDrawer({
												title: "左侧抽屉",
												placement: "left",
												width: 300,
												content: <p>这是左侧抽屉的内容。</p>,
											})
										}
									>
										打开左侧抽屉
									</Button>
									<Button
										onClick={() =>
											openDrawer({
												title: "Drawer 抽屉标题",
												placement: "right",
												width: 400,
												content: (
													<>
														<p>这是一个右侧抽屉的内容。</p>
														<p>支持表单操作：</p>
														<Form layout="vertical">
															<Form.Item label="姓名" name="name">
																<Input placeholder="请输入姓名" />
															</Form.Item>
															<Form.Item label="邮箱" name="email">
																<Input placeholder="请输入邮箱" />
															</Form.Item>
														</Form>
													</>
												),
											})
										}
									>
										打开抽屉 (right)
									</Button>
									<Button
										onClick={() =>
											openDrawer({
												title: "顶部抽屉",
												placement: "top",
												height: 200,
												content: <p>这是顶部抽屉。</p>,
											})
										}
									>
										打开顶部抽屉
									</Button>
									<Button
										onClick={() =>
											openDrawer({
												title: "底部抽屉",
												placement: "bottom",
												height: 200,
												content: <p>这是底部抽屉。</p>,
											})
										}
									>
										打开底部抽屉
									</Button>
									<Button
										onClick={() =>
											openDrawer({
												title: "长内容示例",
												placement: "right",
												width: 480,
												content: (
													<>
														{Array.from({ length: 20 }).map((_, i) => (
															<p key={i}>
																段落 {i + 1}：这是用于测试长内容滚动的段落文本。
															</p>
														))}
													</>
												),
											})
										}
									>
										长内容抽屉
									</Button>
								</Space>
							</section>

							{/* Select 选择器 */}
							<section className="mt-6">
								<Title level={5}>Select 下拉选择</Title>
								<Space
									direction="vertical"
									size="middle"
									style={{ width: "100%" }}
								>
									<Select
										value={selectedValue}
										onChange={setSelectedValue}
										options={selectOptions}
										placeholder="请选择一个选项"
										style={{ width: 240 }}
									/>
									<Select
										mode="multiple"
										placeholder="多选模式"
										style={{ width: 320 }}
										options={selectOptions}
									/>
									<Select
										showSearch
										placeholder="可搜索选择"
										style={{ width: 240 }}
										options={selectOptions}
									/>
									<Select
										disabled
										placeholder="禁用状态"
										style={{ width: 240 }}
										options={selectOptions}
									/>
								</Space>
							</section>

							{/* Dropdown 下拉菜单 */}
							<section className="mt-6">
								<Title level={5}>Dropdown 下拉菜单</Title>
								<Space wrap>
									<Dropdown menu={{ items: menuItems }}>
										<Button>点击下拉 ▾</Button>
									</Dropdown>
									<Dropdown menu={{ items: menuItems }} trigger={["hover"]}>
										<Button>悬浮触发 ▾</Button>
									</Dropdown>
									<Dropdown menu={{ items: menuItems }} placement="bottomRight">
										<Button>右下角 ▾</Button>
									</Dropdown>
								</Space>
							</section>

							{/* Menu 菜单 */}
							<section className="mt-6">
								<Title level={5}>Menu 菜单</Title>
								<Menu
									mode="horizontal"
									items={menuItems}
									style={{ borderBottom: "none" }}
								/>
							</section>

							{/* Popconfirm 气泡确认框 */}
							<section className="mt-6">
								<Title level={5}>Popconfirm 气泡确认框</Title>
								<Space wrap>
									<Popconfirm
										title="确定删除？"
										description="此操作不可逆。"
										onConfirm={() => messageApi.success("已删除")}
										okText="确定"
										cancelText="取消"
									>
										<Button danger>删除</Button>
									</Popconfirm>
									<Popconfirm
										title="确定执行？"
										icon={<QuestionCircleOutlined style={{ color: "red" }} />}
										onConfirm={() => messageApi.info("已执行")}
									>
										<Button>执行操作</Button>
									</Popconfirm>
									<Popconfirm
										title="禁用确认"
										disabled
										onConfirm={() => messageApi.warning("不应触发")}
									>
										<Button>禁用</Button>
									</Popconfirm>
								</Space>
							</section>

							{/* Tree 树形控件 */}
							<section className="mt-6">
								<Title level={5}>Tree 树形控件</Title>
								<Tree
									treeData={treeData}
									defaultExpandAll
									showLine
									style={{ maxWidth: 320 }}
								/>
							</section>

							{/* DatePicker / TimePicker */}
							<section className="mt-6">
								<Title level={5}>DatePicker / TimePicker</Title>
								<Space wrap>
									<DatePicker placeholder="选择日期" />
									<DatePicker.RangePicker
										placeholder={["Start date", "End date"]}
									/>
									<DatePicker showTime placeholder="选择时间" />
									<DatePicker picker="week" placeholder="选择周" />
									<DatePicker picker="month" placeholder="选择月" />
									<DatePicker picker="quarter" placeholder="选择季度" />
									<DatePicker picker="year" placeholder="选择年" />
									<DatePicker placeholder="禁用" disabled value={undefined} />
								</Space>
							</section>

							{/* Form 表单 */}
							<section className="mt-6">
								<Title level={5}>Form 表单</Title>
								<Form layout="vertical">
									<Form.Item
										label="姓名"
										name="name"
										rules={[{ required: true, message: "请输入姓名" }]}
									>
										<Input placeholder="请输入姓名" prefix={<UserOutlined />} />
									</Form.Item>
									<Form.Item
										label="邮箱"
										name="email"
										rules={[{ required: true, message: "请输入邮箱" }]}
									>
										<Input
											placeholder="请输入邮箱"
											prefix={<ClockCircleOutlined />}
										/>
									</Form.Item>
									<Form.Item label="类型" name="type">
										<Select placeholder="请选择类型" options={selectOptions} />
									</Form.Item>
									<Space>
										<Button
											type="primary"
											onClick={() => messageApi.success("提交成功")}
										>
											提交
										</Button>
										<Button onClick={() => messageApi.info("已重置")}>
											重置
										</Button>
									</Space>
								</Form>
							</section>

							{/* 其他悬浮/交互组件 */}
							<div
								className="my-6 flex items-center gap-4"
								style={{
									color: "var(--muted-foreground)",
								}}
							>
								<div
									className="h-px flex-1"
									style={{ background: "var(--border)" }}
								/>
								<span className="text-sm font-medium">其他悬浮/交互组件</span>
								<div
									className="h-px flex-1"
									style={{ background: "var(--border)" }}
								/>
							</div>

							<section className="mt-2">
								<Title level={5}>Switch / Segmented / Slider / Rate</Title>
								<Space
									direction="vertical"
									size="large"
									style={{ width: "100%" }}
								>
									<div>
										<Text strong>Switch：</Text>{" "}
										<Switch
											checkedChildren="开"
											unCheckedChildren="关"
											checked={switchOn}
											onChange={setSwitchOn}
										/>
									</div>
									<div>
										<Text strong>Segmented：</Text>{" "}
										<Segmented
											value={segmentedValue}
											onChange={(val) => setSegmentedValue(val as string)}
											options={["daily", "weekly", "monthly", "yearly"]}
										/>
									</div>
									<div style={{ width: 240 }}>
										<Text strong>Slider：</Text>
										<Slider
											value={sliderValue}
											onChange={setSliderValue}
											min={0}
											max={100}
											tooltip={{ formatter: (v) => `${v}%` }}
										/>
									</div>
									<div>
										<Text strong>Rate：</Text>{" "}
										<Rate value={rateValue} onChange={setRateValue} />
									</div>
								</Space>
							</section>
						</div>
					</SimpleBar>

					{/* 单一动态 Drawer，根据 drawerConfig 渲染 */}
					<Drawer
						title={drawerConfig.title}
						placement={drawerConfig.placement}
						onClose={closeDrawer}
						open={drawerOpen}
						width={drawerConfig.width}
						height={drawerConfig.height}
					>
						{drawerConfig.content}
					</Drawer>
					<Modal
						open={modalOpen}
						onOk={() => setModalOpen(false)}
						onCancel={() => setModalOpen(false)}
					>
						<div className="p-4">
							<p>Modal</p>
						</div>
					</Modal>
				</AntdApp>
			</div>
		</ConfigProvider>
	);
}

App.activate = async (api: HostBridgeProps["api"]) => {
	console.log("[remote-react] activate", api);
};
App.deactivate = (api: HostBridgeProps["api"]) => {
	console.log("[remote-react] deactivate", api);
};

export default App;
