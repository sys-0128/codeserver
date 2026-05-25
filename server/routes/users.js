const router = require('koa-router')()
const User = require('../controller/user')
router.prefix('/user')

router.get('/', User.listAll)
router.post('/addUser', User.create)
router.post('/updateUser', User.update)
router.post('/deleteUser', User.deleteUser)

module.exports = router
