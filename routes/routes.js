const noteRoute = require('./noteRoute');

const routes = [
    {
        path: '/note',
        handler: noteRoute
    }
];

module.exports = apps =>{
    routes.forEach( route =>{
        if(route.path == '/'){
            apps.get( route.path, route.handler)
        } else{
            apps.use( route.path, route.handler)
        };
    });
};