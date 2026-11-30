function applicationEmoji(discord) {
  const endpoint = () => `/applications/${discord.application.id}/emojis`;
  return {
    list: () => discord.requestHandler.request('GET', endpoint(), true).then(({ items }) => items),
    create: (name, image) => discord.requestHandler.request('POST', endpoint(), true, { name, image }),
  };
}

module.exports = applicationEmoji;
