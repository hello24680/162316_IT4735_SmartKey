const bcrypt = require('bcrypt');

exports.hash = async (password) => {
    try {
        const salt = await bcrypt.genSalt(10);
        return await bcrypt.hash(password,salt);
    }catch(err) {
        console.log(err);
        return '';
    }
}

exports.verify = async (password, dbPassword) => {
    try {
        return await bcrypt.compare(password, dbPassword);
    }catch(err) {
        console.log(err);
        return false;
    }
}