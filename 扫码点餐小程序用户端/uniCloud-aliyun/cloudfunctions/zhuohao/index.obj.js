const APPID = 'wx5376a3fb0ff41ab1'
const APPSECRET = '9b2f8ed2856bb81a96fa841d4eb1f5d4'

let accessTokenCache = {
	token: '',
	expireTime: 0
}

async function getAccessToken() {
	const now = Date.now()
	if (accessTokenCache.token && accessTokenCache.expireTime > now) {
		return accessTokenCache.token
	}
	const res = await uniCloud.httpclient.request(
		`https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=${APPID}&secret=${APPSECRET}`, {
			method: 'GET',
			dataType: 'json'
		}
	)
	if (res.data && res.data.access_token) {
		accessTokenCache.token = res.data.access_token
		accessTokenCache.expireTime = now + (res.data.expires_in - 300) * 1000
		return res.data.access_token
	}
	throw new Error('获取access_token失败: ' + JSON.stringify(res.data))
}

module.exports = {
	_before: function() {},

	async generateQRCode(tableNumber) {
		if (!tableNumber) {
			return {
				errCode: 'PARAM_IS_NULL',
				errMsg: '桌号不能为空'
			}
		}

		const db = uniCloud.database()
		const existing = await db.collection('zhuohao').where({
			table_number: tableNumber
		}).get()
		if (existing.data && existing.data.length > 0) {
			return {
				errCode: 'TABLE_EXISTS',
				errMsg: '该桌号已存在'
			}
		}

		const accessToken = await getAccessToken()

		const qrcodeRes = await uniCloud.httpclient.request(
			`https://api.weixin.qq.com/wxa/getwxacodeunlimit?access_token=${accessToken}`, {
				method: 'POST',
				data: {
					scene: tableNumber,
					page: 'pages/index/index',
					width: 430,
					check_path: false,
					env_version: 'release'
				},
				contentType: 'json',
				dataType: 'origin'
			}
		)

		const contentType = qrcodeRes.headers['content-type'] || ''
		if (contentType.includes('application/json')) {
			const errorData = JSON.parse(qrcodeRes.data.toString('utf-8'))
			return {
				errCode: 'QRCODE_ERROR',
				errMsg: '生成小程序码失败',
				data: errorData
			}
		}

		const uploadRes = await uniCloud.uploadFile({
			cloudPath: `qrcode/${tableNumber}_${Date.now()}.png`,
			fileContent: qrcodeRes.data
		})

		const addRes = await db.collection('zhuohao').add({
			table_number: tableNumber,
			qrcode: uploadRes.fileID,
			create_time: Date.now()
		})

		return {
			errCode: 0,
			errMsg: '生成成功',
			data: {
				_id: addRes.id,
				table_number: tableNumber,
				qrcode: uploadRes.fileID,
				create_time: Date.now()
			}
		}
	},

	async getTableList() {
		const db = uniCloud.database()
		const res = await db.collection('zhuohao').orderBy('create_time', 'desc').get()
		return {
			errCode: 0,
			data: res.data
		}
	},

	async deleteTable(id) {
		if (!id) {
			return {
				errCode: 'PARAM_IS_NULL',
				errMsg: '参数不能为空'
			}
		}
		const db = uniCloud.database()
		const record = await db.collection('zhuohao').doc(id).get()
		if (record.data && record.data.length > 0) {
			const qrcode = record.data[0].qrcode
			if (qrcode) {
				await uniCloud.deleteFile({
					fileList: [qrcode]
				})
			}
		}
		await db.collection('zhuohao').doc(id).remove()
		return {
			errCode: 0,
			errMsg: '删除成功'
		}
	}
}
