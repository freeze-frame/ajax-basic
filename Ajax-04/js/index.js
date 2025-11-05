/**
 * 目标1：信息渲染
 *  1.1 获取用户的数据
 *  1.2 回显数据到标签上
 * */
//定义一个参数，creator，用来获取用户信息
const creator = '西兰花'

function getUserInfo () {
  // 1.1 获取用户的数据
  axios({
    url: 'https://hmajax.itheima.net/api/settings',
    params: {
      creator
    }
  }).then(res => {
    // 1.2 回显数据到标签上
    console.log(res.data.data)
    // 将数据渲染到页面上
    const data = res.data.data
    Object.keys(data).forEach(key => {
      if (key === 'avatar') {
        document.querySelector('.prew').src = data[key]
      } else if (key === 'gender') {
        // 性别渲染，根据性别值设置label的样式
        //获取所有性别标签 伪数组[男radios，女radios]
        const genderRadios = document.querySelectorAll('.gender')
        //找到对应标签 选中性别作为索引即可获取对应的标签
        genderRadios[data[key]].checked = true
      } else {
        document.querySelector(`.${key}`).value = data[key]
      }
    })
  })
}
// 调用函数
getUserInfo()

/* 目标2：修改头像 */
// 绑定修改头像事件
document.querySelector('.upload').addEventListener('change', function () {
  // 获取上传的文件
  const file = this.files[0]
  console.log(file)
  //存储到FormData对象中
  const avatar = new FormData()
  avatar.append('avatar', file)
  //也要将creator信息一起提交到服务器
  avatar.append('creator', creator)
  console.log(avatar)
  // 发送axios请求
  axios({
    url: 'https://hmajax.itheima.net/api/avatar',
    method: 'put',
    data: avatar
  }).then(res => {
    // 回显数据到标签上
    console.log(res.data)
    // 将数据渲染到页面上
    const imgurl = res.data.data.avatar
    console.log(imgurl)
    document.querySelector('.prew').src = imgurl
  })
})

/* 目标：修改信息 */
document.querySelector('.submit').addEventListener('click', function () {
  //通过form表单获取用户输入的信息
  //使用serialize()方法获取表单数据
  let data = serialize(document.querySelector('.user-form'), {
    hash: true,
    empty: true
  })
  // 此处后端接口要求性别值是数字
  data.gender = +data.gender
  // if (data.gender == '0') {
  //   data.gender = 0
  // } else {
  //   data.gender = 1
  // }
  data.creator = creator
  console.log(data)

  //将数据发送到服务器
  axios({
    url: 'https://hmajax.itheima.net/api/settings',
    method: 'put',
    data
  })
    .then(res => {
      console.log(res.data)
      //使用 Bootstrap 的 Toast 组件来显示提示框
      const toastEl = document.querySelector('.my-toast')
      const toast = new bootstrap.Toast(toastEl)
      toast.show()
      // 刷新页面
      getUserInfo()
    })
    .catch(err => {
      console.log(err)
    })
})
