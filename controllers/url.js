const { nanoid } = require('nanoid');
const URL = require('../models/urls');

async function handleGenerateNewShortUrl (req, res){
    const body = req.body;
    if(!body.url){
        return res.status(400).json({
            error: "url is required"
        })
    }
    const shortId = nanoid(8);
    await URL.create({
        shortId: shortId,
        redirectUrl: body.url,
        visitHistory:  [],
        createdBy: req.user._id
    })
 
    return res.render('home',{
        id: shortId
    })
}

async function handleRedirection(req, res){
    const shortId = req.params.shortid;
    const getUrls = await URL.findOneAndUpdate(
        {
            shortId
        },
        {    
            $push: {
                visitHistory: {
                    timestamp: new Date()
                }
            }
        }
    );
    if(getUrls === null){
        return res.render('404')
    }
    res.redirect(getUrls.redirectUrl);
}

module.exports = { handleGenerateNewShortUrl, handleRedirection };