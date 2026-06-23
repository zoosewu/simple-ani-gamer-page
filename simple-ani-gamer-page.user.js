// ==UserScript==
// @name         SimpleAniGamerPage
// @namespace    http://tampermonkey.net/
// @version      1.0.1
// @description  try to take over the world!
// @author       zoosewu
// @match        https://home.gamer.com.tw/*
// @match        https://forum.gamer.com.tw/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=gamer.com.tw
// @grant        GM.addStyle
// @require      https://cdnjs.cloudflare.com/ajax/libs/rxjs/7.8.1/rxjs.umd.min.js
// @updateURL    https://github.com/zoosewu/simple-ani-gamer-page/releases/latest/download/simple-ani-gamer-page.user.js
// @downloadURL  https://github.com/zoosewu/simple-ani-gamer-page/releases/latest/download/simple-ani-gamer-page.user.js
// ==/UserScript==
/*global rxjs*/

// remove element
const elements2Remove = rxjs.concat(
    rxjs.of(document?.getElementById('BH-top-data')),
    rxjs.of(document?.getElementById('BH-menu-path')),
    rxjs.of(document?.getElementById('BH-slave')),
    rxjs.of(document?.getElementById('bh-banner')),
    rxjs.from([...document?.getElementsByClassName('baha_quicktool no-bottombar')]),
    rxjs.from([...document?.getElementsByClassName('TOP-bh')]),
    rxjs.from([...document?.getElementsByClassName('c-fixed--header')]),
    rxjs.from([...document?.getElementsByClassName('c-section__side')]),
    rxjs.from([...document?.getElementsByClassName('image-status-bar')]),
    rxjs.from([...document?.getElementsByClassName('c-post__body__signature nocontent')]),
    rxjs.from([...document?.getElementsByClassName('reply-avatar')]),
    rxjs.from([...document?.getElementsByClassName('c-section__main popular')]),
    rxjs.from([...document?.getElementsByClassName('main-nav')]),
    rxjs.from([...document?.getElementsByClassName('main-sidebar__brief')])
)

rxjs.of(undefined).pipe(rxjs.delay(10), rxjs.switchMap(() => elements2Remove)).subscribe(element => element?.remove())

// remove bg
rxjs.from(document.getElementsByTagName('body')).subscribe(ele => {ele.style.background = 'unset'})

// change width to 100%
const element2FullWidth = rxjs.concat(
    rxjs.from([...document?.getElementsByClassName('c-section__main')]),
    rxjs.of(document?.getElementById('BH-master')),
    rxjs.from([...document?.getElementsByClassName('main-container__content')]),
    rxjs.from([...document?.getElementsByClassName('main-container__wrap')]),
    rxjs.from([...document?.getElementsByClassName('creation-center')]),
)
rxjs.of(undefined).pipe(rxjs.delay(10), rxjs.switchMap(() => element2FullWidth)).subscribe(element => {
    element.style.width = '100%';
    element.style.maxWidth = 'unset';
})

// change color to gray
const element2Gray = rxjs.concat(
    rxjs.from([...document?.getElementsByClassName('ef-btn ef-firework tippy-gpbp')]).pipe(rxjs.tap(element => {element.style['border-color'] = 'hsl(0, 0%, 65%)'})),
    rxjs.from([...document?.getElementsByClassName('icon material-icons')]).pipe(rxjs.tap(element => {element.style.color = 'hsl(0, 0%, 65%)'})),
)
rxjs.of(undefined).pipe(rxjs.delay(10), rxjs.switchMap(() => element2Gray)).subscribe()

// other
rxjs.from([...document?.getElementsByClassName('main-container')]).subscribe(element => {element.style.marginTop = '0px'})


    // change color by override css
    GM.addStyle(`
.c-reply__item .reply-content .reply-content__article a,
.c-reply__item .reply-content .reply-content__user,
.c-post__header__author .userid,
.c-reply__head .more-reply,
.usertitle,
.c-post__header__author .postcount .postgp,
.c-reply__item .reply-content .reply-content__footer .buttonbar .gp.is-highlight,
.c-reply__item .reply-content .reply-content__footer .buttonbar .gp-count.is-highlight {
    color: hsl(0, 0%, 65%);
    background: unset;
}
.comment_hot-tag {
    background: hsl(0, 0%, 65%);
}
.c-reply,
.c-reply__item:hover {
    background: #f9f9f9;
}
`)

