module.exports = function (config) {
    config.set({
        basePath: '..',
        // pnpm no deja que karma encuentre los plugins solo
        plugins: [require('karma-mocha'), require('karma-mocha-reporter'), require('karma-chrome-launcher')],
        frameworks: ['mocha'],
        files: ['tmp/test.js'],
        reporters: ['mocha'],
        port: 9090,
        colors: true,
        logLevel: config.LOG_INFO,
        browsers: ['ChromeHeadless'],
        autoWatch: false,
        singleRun: true,
        concurrency: Infinity
    })
}
