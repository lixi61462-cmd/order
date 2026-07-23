<template>
	<view class="page-container">
		<view class="welcome">
			<text>欢迎来到</text>
			<text>{{ bus_name }}</text>
		</view>
		
		<view class="people-view">
			<view class="hello">您好，请选择就餐人数</view>
			<view class="table-num" @click="open">桌号：{{ table_number_computed }}</view>
			
			<view class="table-num table-scroll">
				<scroll-view scroll-x="true" class="scroll-view_H" enable-flex>
					<view class="table-block">
						<block v-for="(item, index) in people" :key="index">
							<view @click="choice(index, item)" :class="{activetext: index === num}">
								{{ item }}
							</view>
						</block>
					</view>
				</scroll-view>
			</view>
			
			<view class="start-diancan" 
				:class="[num > -1 && table_number != null ? 'start-activ' : '']" 
				@click="start()"
				:disabled="num <= -1 || table_number == null">
				开始点餐
			</view>
		</view>

		<jpSelect ref="jpSelect" :list="list" @checked="checked" :item="item" select="radio" title="请选择桌号"></jpSelect>
	</view>
</template>

<script>
	import jpSelect from '../../components/jp-select/jp-select.vue';
	const zhuohaoObj = uniCloud.importObject('zhuohao')
	
	export default {
		components: { jpSelect },
		data() {
			return {
				num: -1,
				people: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
				table_number: null,
				bus_name: '',
				item: '',
				list: []
			}
		},
		methods: {
			async get_infor() {
				this.bus_name = '知北味饺子'
				uni.setStorageSync('shop_infor', this.bus_name)
			},
			async all_table() {
				try {
					const res = await zhuohaoObj.getTableList()
					if (res.errCode === 0) {
						this.list = res.data.map(item => ({
							id: item._id,
							name: item.table_number
						}))
					}
				} catch (e) {
					console.error('获取桌号列表失败', e)
				}
			},
			checked(el) {
				this.item = el
				this.table_number = this.item?.name || ''
				uni.setStorageSync('table_num', this.table_number)
			},
			open() {
				this.$refs.jpSelect?.toOpen()
			},
			choice(index, item) {
				this.num = index
				uni.setStorageSync('number_of_diners', item)
			},
			start() {
				if (this.num <= -1 || this.table_number == null) {
					uni.showToast({ title: '请选择桌号和人数', icon: 'none' })
					return
				}
				uni.reLaunch({ url: '/pages/home-page/page' })
			},
		},
		computed: {
			table_number_computed() {
				return this.table_number || '点击选择桌号'
			}
		},
		onLoad(e) {
			this.get_infor()
			if (e.scene) {
				const scene = decodeURIComponent(e.scene)
				this.table_number = scene
				uni.setStorageSync('table_num', this.table_number)
			} else if (e.number) {
				this.table_number = e.number
				uni.setStorageSync('table_num', this.table_number)
			} else {
				this.all_table()
				// 修复：延迟打开，防止 $refs 未渲染完成报错
				setTimeout(() => {
					this.$refs.jpSelect?.toOpen()
				}, 300)
			}
		}
	}
</script>

<style scoped>
	/* 页面容器 + 背景图修复 */
	.page-container {
		min-height: 100vh;
		background-image: url('https://img1.baidu.com/it/u=3304290585,1390740904&fm=253&fmt=auto&app=138&f=JPEG?w=720&h=490');
		background-attachment: fixed;
		background-repeat: no-repeat;
		background-size: cover;
		padding-bottom: 20rpx;
		box-sizing: border-box;
	}

	.welcome {
		color: #FFFFFF;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding-top: 270rpx;
	}

	.welcome text {
		font-size: 50rpx;
	}

	.welcome text:nth-child(1) {
		font-family: monospace;
		padding-bottom: 20rpx;
	}

	.people-view {
		background-color: #FFFFFF;
		margin: 350rpx 30rpx 0;
		padding: 20rpx;
		border-radius: 15rpx;
		box-shadow: 0 0 10rpx rgba(0,0,0,0.1);
	}

	.hello {
		height: 80rpx;
		font-size: 35rpx;
		font-weight: bold;
		line-height: 80rpx;
	}

	.table-num {
		font-size: 30rpx;
		margin: 10rpx 0;
	}

	.table-scroll {
		margin-top: 40rpx;
	}

	.scroll-view_H {
		width: 100%;
		height: 75rpx;
	}

	.table-block {
		display: flex;
		align-items: center;
	}

	.table-block view {
		height: 75rpx;
		line-height: 75rpx;
		text-align: center;
		background-color: #f7f8f9;
		margin-right: 25rpx;
		padding: 0 40rpx;
		border-radius: 15rpx;
		flex-shrink: 0;
	}

	/* 选中颜色 */
	.activetext {
		background-color: #1296db !important;
		color: #fff !important;
	}

	.start-diancan {
		height: 90rpx;
		line-height: 90rpx;
		background-color: #eee;
		color: #999;
		text-align: center;
		margin-top: 40rpx;
		border-radius: 15rpx;
		font-size: 32rpx;
	}

	.start-activ {
		background: linear-gradient(to right, #4aa3d2, #1296db) !important;
		color: #ffffff !important;
	}
</style>