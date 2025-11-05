/**
 * 目标：网站-更换背景
 *  1. 选择图片上传，设置body背景
 *  2. 上传成功时，"保存"图片url网址
 *  3. 网页运行后，"获取"url网址使用
 * */

document.querySelector('.bg-ipt').addEventListener('change', function () {
  // 获取上传文件
  const file = this.files[0]
  console.log(file)
  //将文件存入FormData对象
  const formData = new FormData()
  formData.append('img', file)
  //存储图片url
  let imgUrl = ''
  // 发送上传图片请求
  axios({
    url: 'https://hmajax.itheima.net/api/uploadimg',
    method: 'post',
    data: formData
  })
    .then(res => {
      console.log(res.data.data.url)
      imgUrl = res.data.data.url
      // 设置body背景图
      document.body.style.backgroundImage = `url(${imgUrl})`
      //实现本地持久化图片url
      // 使用localStorage保存图片url
      localStorage.setItem('imgUrl', imgUrl)
    })
    .catch(err => {
      console.log(err)
    })
})

// 网页运行后，获取本地存储的图片url
if (localStorage.getItem('imgUrl')) {
  // 获取本地存储的图片url，设置body背景图
  document.body.style.backgroundImage = `url(${localStorage.getItem('imgUrl')})`
}
