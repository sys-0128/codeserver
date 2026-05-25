const Sequelize = require('sequelize')
const log4js = require('../utils/log4js')
const sequelize = new Sequelize('dev5', 'root', '129156', {
  host: 'localhost',
  dialect: 'mysql',
  //   operatorsAliases: true,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000, // 你的连接如果十秒没有任何操作 就会断开
  },
})

sequelize
  .authenticate()
  .then(() => {
    log4js.info('连接成功')
  })
  .catch((error) => {
    log4js.error('连接失败')
  })

// 关键的地方 就是根据我们的模型自动创建表格
sequelize.sync()
module.exports = sequelize
