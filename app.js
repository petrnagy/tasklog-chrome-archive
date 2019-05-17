/*
* index.js
*
* This file is part of the Tomatoid project (https://tasklog.app/)
* Copyright (c) 2013 Petr Nagy (http://www.petrnagy.cz/)
* See readme.txt for more information
*/

var app = {

    initialHref: null,
    
    // PRODUCTION
    tomatoid: 'https://tasklog.app/api/?family=chrome',
    build: 'https://tasklog.app/api/build',
    
    // DEVELOPMENT
    // tomatoid: 'http://localhost:8082/api/?family=chrome',
    // build: 'http://localhost:8082/api/build',

    // Application Constructor
    initialize: function () {
        this.initialHref = window.location.href;
        this.onDeviceReady();
        // document.addEventListener('deviceready', this.onDeviceReady, false);
        // document.addEventListener('resume', this.onDeviceResume, false);
    },

    onDeviceReady: function() {
        var that = app;
        that.checkInternet(function(){
            that.startup();
        });
    }, // end method

    onDeviceResume: function() {
        var that = app;
        // navigator.splashscreen.show();
        that.checkInternet(function(){
            that.getAjax(that.build + '?ts=' + (new Date).getTime().toString(), function(newBuild){
                if ( newBuild == window.tomatoid.vars.build ) {
                    navigator.splashscreen.hide();
                    window.tomatoid.signal('resume');
                } else {
                    window.tomatoid.signal('reload');
                    that.restart();
                } // end if-else
            }); 
        });
    }, // end method

    run: function() {
        var that = app;
        run();
        that.setLocale();
    }, // end method

    setLocale: function() {
        var that = app;
        if ( navigator.globalization ) {
            navigator.globalization.getDatePattern(function(res) {
                window.tomatoid.signal('locale', res);
            }, function() {
                // error callback
            }, { formatLength: 'full', selector:'date and time', });
        } // end if
    }, // end method

    checkInternet: function(callback) {
        var that = app;
        if ( ! navigator.onLine ) {
            console.log("An internet connection is required to continue");
                setTimeout(function(){
                    that.checkInternet(callback);
                }, 3000);
            // navigator.splashscreen.hide();
            // navigator.notification.alert('An internet connection is required to continue', function(){
            //     setTimeout(function(){
            //         that.checkInternet(callback);
            //     }, 3000);
            // }, 'Whoops!', 'Try again');
        } else {
            callback();
        } // end if
    }, // end method

    startup: function() {
        var that = app;
        that.getAjax(that.tomatoid, function(response){
            // navigator.splashscreen.hide();
            var html = document.getElementById('html');
            html.innerHTML = response;

            eval(document.getElementById('js-vars').innerHTML);
            eval(document.getElementById('js-library').innerHTML);
            eval(document.getElementById('js-loader').innerHTML)

            scriptsLoader(window.scriptsToLoad, function() {
                that.run();
            });
        });
    }, // end method
    
    restart: function() {
        var that = app;
        navigator.splashscreen.show();
        window.location = that.initialHref;
    }, // end method

    getAjax: function(url, success) {
        var that = app;
        var xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.onreadystatechange = function() {
            if (xhr.readyState>3 && xhr.status==200) success(xhr.responseText);
        };
        xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
        xhr.send();
        return xhr;
    }, // end method

};

app.initialize();