<template>
	<!-- 我的订单 -->
	<view>
		<block>
		<view class="my-order-view">
			<view class="my-order-name">
				<text>知北味饺子</text>
				<text>已完成</text>
			</view>
			<view class="my-order-number">
				<view>
					<view>
						<text>桌台名称 ：</text>
						<text>001</text>
					</view>
					<view class="my-order-time">
						<text>下单时间 ：</text>
						<text>2024-5-25 15:40</text>
					</view>
				</view>
				<view class="my-order-price">¥35</view>
			</view>
		</view>
		</block>
		
		<block>
		<view class="my-order-view">
			<view class="my-order-name">
				<text>知北味饺子</text>
				<text>已完成</text>
			</view>
			<view class="my-order-number">
				<view>
					<view>
						<text>桌台名称 ：</text>
						<text>001</text>
					</view>
					<view class="my-order-time">
						<text>下单时间 ：</text>
						<text>2024-5-25 15:40</text>
					</view>
				</view>
				<view class="my-order-price">¥35</view>
			</view>
		</view>
		</block>
		<view style="height: 100rpx;"></view>
	</view>
</template>

<script>

</script>

<style>
page{background-color: #f4f4f4;}
.my-order-view{
	background-color: #FFFFFF;
	border-radius: 10rpx;
	margin: 20rpx;
	padding: 20rpx;
}
.my-order-name{
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding-bottom: 20rpx;
	border-bottom: 1rpx solid #e5e5e5;
}
.my-order-name text:nth-child(1){
	font-weight: bold;
}
.my-order-number{
	padding-top: 20rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	color: #999999;
}
.my-order-time{
	padding-top: 20rpx;
}
.my-order-price{
	color: #000000 !important;
	font-weight: bold;
}
</style>
