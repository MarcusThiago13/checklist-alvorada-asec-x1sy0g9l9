migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    let record
    try {
      record = app.findAuthRecordByEmail('_pb_users_auth_', 'marcusthiago.adv@gmail.com')
    } catch (_) {
      record = new Record(users)
      record.setEmail('marcusthiago.adv@gmail.com')
      record.set('name', 'Marcus Thiago')
      record.setVerified(true)
    }

    record.setPassword('Asec2026!')
    app.save(record)
  },
  (app) => {
    // No deletion in down migration as the user might have existed prior to this script
  },
)
