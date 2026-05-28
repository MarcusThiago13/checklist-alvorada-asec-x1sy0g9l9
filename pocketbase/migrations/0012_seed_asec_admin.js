migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('_pb_users_auth_')

    // Create or Update asec@alvorada.org.br
    try {
      const existing = app.findAuthRecordByEmail('_pb_users_auth_', 'asec@alvorada.org.br')
      existing.setPassword('Asec2026!')
      existing.setVerified(true)
      app.save(existing)
    } catch (_) {
      const record = new Record(users)
      record.setEmail('asec@alvorada.org.br')
      record.setPassword('Asec2026!')
      record.setVerified(true)
      record.set('name', 'Admin ASEC')
      app.save(record)
    }

    // Delete previous placeholder admin
    try {
      const oldAdmin = app.findAuthRecordByEmail('_pb_users_auth_', 'marcusthiago.adv@gmail.com')
      app.delete(oldAdmin)
    } catch (_) {}
  },
  (app) => {
    try {
      const record = app.findAuthRecordByEmail('_pb_users_auth_', 'asec@alvorada.org.br')
      app.delete(record)
    } catch (_) {}
  },
)
