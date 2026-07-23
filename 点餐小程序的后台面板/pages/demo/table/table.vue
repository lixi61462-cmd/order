<template>
	<view>
		<view class="uni-header">
			<view class="uni-group hide-on-phone">
				<view class="uni-title">{{$t('demo.table.title')}}</view>
			</view>
			<view class="uni-group">
				<input class="uni-search" type="text" v-model="searchVal" @confirm="search" :placeholder="$t('common.placeholder.query')" />
				<button class="uni-button" type="default" size="mini" @click="search">{{$t('common.button.search')}}</button>
				<button class="uni-button" type="primary" size="mini">{{$t('common.button.add')}}</button>
				<button class="uni-button" type="warn" size="mini" @click="delTable">{{$t('common.button.batchDelete')}}</button>
			</view>
		</view>
		<view class="uni-container">
			<uni-table :loading="loading" border stripe type="selection" :emptyText="$t('common.empty')" @selection-change="selectionChange">
				<uni-tr>
					<uni-th width="100" align="center">桌号</uni-th>
					<uni-th width="150" align="center">日期</uni-th>
					<uni-th width="150" align="center">姓名</uni-th>
					<uni-th align="center">地址</uni-th>
					<uni-th width="204" align="center">设置</uni-th>
				</uni-tr>
				<uni-tr v-for="(item ,index) in tableData" :key="index">
					<uni-td>{{item.tableNo}}</uni-td>
					<uni-td>{{item.date}}</uni-td>
					<uni-td>
						<view class="name">{{item.name}}</view>
					</uni-td>
					<uni-td>{{item.address}}</uni-td>
					<uni-td>
						<view class="uni-group">
							<button class="uni-button" size="mini" type="primary">{{$t('common.button.edit')}}</button>
							<button class="uni-button" size="mini" type="warn">{{$t('common.button.delete')}}</button>
						</view>
					</uni-td>
				</uni-tr>
			</uni-table>
			<view class="uni-pagination-box">
				<uni-pagination show-icon :page-size="pageSize" :current="pageCurrent" :total="total" @change="change" />
			</view>
		</view>
		<fix-window />
	</view>
</template>

<script>
	import tableData from './tableData.js'

	export default {
		data() {
			return {
				searchVal: '',
				tableData: [],
				allData: [],
				pageSize: 10,
				pageCurrent: 1,
				total: 0,
				loading: false,
				selectedIndexs: []
			}
		},

		onLoad() {
			this.allData = tableData
			this.getData(1)
		},

		methods: {
			selectionChange(e) {
				this.selectedIndexs = e.detail.index
			},

			delTable() {
				console.log('批量删除', this.selectedIndexs)
			},

			change(e) {
				this.getData(e.current)
			},

			search() {
				this.pageCurrent = 1
				this.getData(1, this.searchVal)
			},

			getData(pageCurrent, value = "") {
				this.loading = true
				this.pageCurrent = pageCurrent

				let filterData = this.allData.filter(item => {
					if (!value) return true
					// 桌号、姓名、地址、日期都能搜
					return item.tableNo.includes(value) 
						|| item.name.includes(value) 
						|| item.address.includes(value) 
						|| item.date.includes(value)
				})

				this.total = filterData.length
				const start = (pageCurrent - 1) * this.pageSize
				const end = start + this.pageSize
				this.tableData = filterData.slice(start, end)

				this.loading = false
			}
		}
	}
</script>

<style>
	/* #ifndef H5 */
	page {
		padding-top: 85px;
	}
	/* #endif */
</style>