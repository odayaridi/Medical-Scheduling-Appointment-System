const sequelize = require("../database/dbConfig");
const HttpError = require("../utils/HttpError");

const checkRolePermission =  (givenPermission) =>{
  return async (req,res,next) => {
    const {userId,roleId} = req.session.user;
    const sql = 'SELECT * FROM users JOIN role_permissions USING (role_id) JOIN permissions  USING(permission_id) WHERE role_id = ? AND permission_name = ? AND user_id = ?';
       const result = await sequelize.query(sql, {
        replacements: [roleId, givenPermission,userId],
        type: sequelize.QueryTypes.SELECT,
      });
      if(!result[0]){
        throw new HttpError('Access forbidden: You do not have the required permission',403);
      }
      next();  
  }
}

module.exports = checkRolePermission;