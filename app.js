const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

//creare una USER
prisma.user.create({
    data: {
        mail: 'elisa@tiscali.it',
        name: 'Elisa'
    }
}).then( newUser => console.log('user creata correttamente', newUser))
.catch(error => console.error(error));