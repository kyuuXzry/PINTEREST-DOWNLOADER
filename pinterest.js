/*
 * © Paduka Kyuu
 * WhatsApp : 62856726744
 * Instagram : Rissxzry_
 * Jangan hapus credit, hargai creator
 *
 * WAJIB INSTALL SEBELUM PLUGIN JALAN:
 * npm install axios axios-cookiejar-support tough-cookie
 * KEMUDIAN RESTART BOT
 */

const axios = require('axios');
const { CookieJar } = require('tough-cookie');
const { wrapper } = require('axios-cookiejar-support');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { generateWAMessageFromContent, generateWAMessage } = require('@whiskeysockets/baileys');

module.exports = async (m, kyuuai) => {
  const { Reply, text, command, isRegistered, isCreator, isPremium, checkLimit, addLimit } = kyuuai;

  if (!["pinpic", "pinimg"].includes(command)) return;

  if (!isRegistered(m.sender) && !isCreator) {
    return Reply(global.mess.verifikasi);
  }
  if (checkLimit && checkLimit(m.sender, isPremium, isCreator)) {
    return Reply(global.mess.limit);
  }

  if (!text) {
    return Reply(`Contoh: .${command} kucing`);
  }

  await kyuuai.sendMessage(m.chat, { react: { text: '⏳', key: m.key } });
  Reply('⏳ Sedang mencari gambar...');

  const jar = new CookieJar();
  const client = wrapper(axios.create({ jar }));

  try {
    await client.get('https://id.pinterest.com/', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Mobile Safari/537.36'
      }
    });

    const cookies = await jar.getCookies('https://id.pinterest.com/');
    let csrfToken = null;
    for (const cookie of cookies) {
      if (cookie.key === 'csrftoken') {
        csrfToken = cookie.value;
        break;
      }
    }

    if (!csrfToken) {
      return Reply('❌ Gagal mendapatkan CSRF token dari session Pinterest.');
    }

    const url = 'https://id.pinterest.com/resource/BaseSearchResource/get/';
    const basePayload = {
      source_url: `/search/pins/?q=${text}&rs=typed`,
      data: {
        options: {
          query: text,
          scope: "pins",
          appliedProductFilters: "---",
          bookmarks: [],
          rs: "typed"
        },
        context: {}
      }
    };

    const headers = {
      'Content-Type': 'application/json; charset=utf-8',
      'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Mobile Safari/537.36',
      'Accept': 'application/json, text/plain, */*',
      'Referer': `https://id.pinterest.com/search/pins/?q=${text}&rs=typed`,
      'X-CSRFToken': csrfToken,
      'X-Requested-With': 'XMLHttpRequest'
    };

    let allImages = [];
    let currentBookmark = null;

    for (let page = 0; page < 3; page++) {
      if (currentBookmark) {
        basePayload.data.options.bookmarks = [currentBookmark];
      }

      const { data } = await client.post(url, basePayload, { headers });
      const results = data?.resource_response?.data?.results;
      if (!results || results.length === 0) break;

      const preferredSizes = ['736x', '474x', '236x', '170x'];
      for (const pin of results) {
        if (pin.images) {
          for (const size of preferredSizes) {
            if (pin.images[size] && pin.images[size].url) {
              allImages.push(pin.images[size].url);
              break;
            }
          }
        }
      }

      currentBookmark = data?.resource_response?.bookmark;
      if (!currentBookmark || currentBookmark === "-end-") break;
    }

    if (allImages.length === 0) {
      return Reply('❌ Gagal mengekstrak URL gambar.');
    }

    const shuffle = (arr) => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };

    const shuffledImages = shuffle([...allImages]);
    const selected = shuffledImages.slice(0, Math.min(10, shuffledImages.length));

    const tmpDir = path.join(__dirname, '..', 'tmp');
    if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });

    const downloadedImages = [];
    for (const imgUrl of selected) {
      try {
        const res = await client.get(imgUrl, { responseType: 'arraybuffer', headers: { 'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Mobile Safari/537.36' } });
        const buf = Buffer.from(res.data);
        if (buf.length > 100) {
          downloadedImages.push(buf);
        }
      } catch (e) {
        console.warn('Gagal download:', e.message);
      }
    }

    if (downloadedImages.length === 0) {
      return Reply('❌ Gagal mendownload gambar-gambar tersebut.');
    }

    const albumMsg = await generateWAMessageFromContent(m.chat, {
      messageContextInfo: {
        messageSecret: crypto.randomBytes(32),
      },
      albumMessage: {
        expectedImageCount: downloadedImages.length,
        expectedVideoCount: 0,
      },
    }, {
      userJid: m.sender,
      quoted: m,
      upload: kyuuai.waUploadToServer
    });

    await kyuuai.relayMessage(m.chat, albumMsg.message, {
      messageId: albumMsg.key.id
    });

    for (let i = 0; i < downloadedImages.length; i++) {
      let mediaContent = { image: downloadedImages[i] };
      if (i === 0) {
        mediaContent.caption = `✅ Pinterest result\n\nKeyword: ${text}\nTotal: ${downloadedImages.length} gambar`;
      }

      const imgMsg = await generateWAMessage(m.chat, mediaContent, {
        upload: kyuuai.waUploadToServer
      });

      imgMsg.message.messageContextInfo = {
        messageSecret: crypto.randomBytes(32),
        messageAssociation: {
          associationType: 1,
          parentMessageKey: albumMsg.key,
        }
      };

      await kyuuai.relayMessage(m.chat, imgMsg.message, {
        messageId: imgMsg.key.id,
      });
    }

    await kyuuai.sendMessage(m.chat, { react: { text: '✅', key: m.key } });

    if (fs.existsSync(tmpDir)) {
      fs.readdirSync(tmpDir).forEach(f => {
        if (f.startsWith('pin_')) fs.unlinkSync(path.join(tmpDir, f));
      });
    }
    if (addLimit) addLimit(m.sender, isPremium, isCreator);

  } catch (err) {
    console.error('[PIN ERROR]', err);
    await kyuuai.sendMessage(m.chat, { react: { text: '❌', key: m.key } });
    Reply(`❌ Gagal: ${err.message}`);
  }
};

module.exports.command = ['pinpic', 'pinimg'];
module.exports.tags = ['downloader'];
module.exports.help = ['pinpic <keyword>'];