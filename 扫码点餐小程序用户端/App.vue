<script>
	export default {
		globalData:{
			Modelmes:null
		},
		onLaunch() {
			wx.cloud.init({
			  env: '',
			  traceUser: true,
			})
			
			// 获取设备型号
			wx.getSystemInfo({
				success:(res)=>{
					if(res.safeArea.top > 40){//iphone
						this.globalData.Modelmes = true
					}else{
						this.globalData.Modelmes = false
					}
				}
			})
		},
	}
</script>

<style>
	/*每个页面公共css */
</style>
