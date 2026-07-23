<template>
	<view>
		<!-- 搜索框 -->
		<view class="search-flex">
			<view class="search-input">
				<image src="/static/sousuo.png" mode="widthFix"></image>
				<input type="text" focus placeholder="输入菜品关键词"
				@input="inputFun"
				@focus="focusFun"
				v-model="Key_words"
				>
			</view>
			<view class="search-Cancel">取消</view>
		</view>
		<view :style=" 'height:' + Comm_top + 'px;' "></view>
		<!-- 实时检索结果展示 -->
		
	</view>
</template>

<script>
// 引入单个商品弹出
import Details from './components/goods-details.vue'
import {shake} from '../../config/anti-shake.js'
export default {
	components: {Details},
	data() {
		return {
			
		}
	},
	onLoad(event) {
		// 获取输入框的高度
		const query = wx.createSelectorQuery()
		query.select('.search-flex').boundingClientRect()
		query.exec((res) => {
			// console.log(res)
			this.Comm_top = res[0].height
		})
		
	},

	methods: {
	
	},
}
</script>

<style scoped>
	.search-flex {
		display: flex;
		align-items: center;
		padding: 20rpx;
		background-color: #ffffff;
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
	}

	.search-input {
		background: #f8f8f8;
		border-radius: 10upx;
		display: flex;
		flex: 1;
		position: relative;
		height: 65rpx;
	}

	.search-input input {
		height: 65rpx;
		width: 100%;
		font-size: 30upx;
		color: #b2b2b2;
		padding-left: 80upx;
	}

	.search-input image {
		width: 35upx;
		height: 35upx;
		position: absolute;
		left: 30upx;
		align-self: center;
	}

	.search-Cancel {
		margin-left: 30rpx;
	}
	/* 搜索结果展示 */
	.search-list{
		padding: 20rpx 30rpx;
		color: coral;
		font-weight: bold;
	}
</style>
