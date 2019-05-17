'use strict';

let app = new Framework7();
let $$ = window.Dom7;

(function(){
    initialize();

    $$('.checkbox').on('click', function (e) {
        let $el = $$(this);
        let $input = $el.parent().find('input');
        
        setTimeout(function(){
            let k = $input.attr('name');
            let val = $input.is(':checked');
            chrome.storage.sync.set({[k]: val}, function() {  });
        }, 100);

        app.alert('Thanks for using Tasklog!<br />This feature will be available in a few weeks.', 'Hey there!');
    });    
})(app, $$)

function initialize() {
    let items = $$('.label-switch input[type="checkbox"]');
    items.each(function(){
        let item = $$(this);
        let k = item.attr('name');
        chrome.storage.sync.get(k, function(res){
            if ( true == res[k] ) {
                item.attr('checked', true);
            } // end if
        });
    });
};