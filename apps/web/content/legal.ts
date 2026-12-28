import type { SupportedLocale } from "@/i18n/types";

export type LegalDocument = {
  title: string;
  summary: string;
  updated: string;
  emailLabel: string;
  sections: readonly { title: string; paragraphs: readonly string[] }[];
};
export type LegalKind = "privacy" | "terms" | "contact";
const zh: Record<LegalKind, LegalDocument> = {
  privacy: {
    title: "隐私政策",
    summary: "说明 Lampy 1.0.0 与本网站如何处理私人记录、家庭分享、账号、安全和举报数据，以及你的选择。",
    updated: "更新日期：2026年10月26日 · 适用 Lampy 1.0.0",
    emailLabel: "隐私与数据请求",
    sections: [
      { title: "谁负责这些数据", paragraphs: ["Lampy 由 Lampy 开发者运营，开发者负责本政策所述的数据处理。支持、隐私咨询及申诉邮箱为 support@5sparks.ai。本政策同时说明 App 与官网的不同数据范围。"] },
      { title: "私人记录默认保存在本机", paragraphs: ["未主动分享的个人文字、感受、日期、照片、声音和个人生活册保存在设备的应用空间，不会自动上传到 Lampy 家庭服务。私人记录不要求登录；登录不会把本机个人库自动绑定、迁移到账号或同步到其他设备。", "Lampy 是记录与回顾工具，不提供私人记录云备份或异常恢复服务。请自行保管本机记录。系统备份是否包含这些文件取决于系统及你的设置；卸载应用通常会清除应用空间。1.0.0 不提供个人或家庭成品导出、PDF、内容包或打印入口。"] },
      { title: "Apple 登录、昵称与家庭关系", paragraphs: ["使用家庭功能时，服务验证 Apple 提供的账号标识，保存 Lampy 用户标识、登录会话、有效期、昵称及必要的授权挑战信息。正式 Apple 登录不请求姓名或邮箱，不以邮箱自动合并账号。昵称用于显示家庭身份。", "家庭名称、成员身份、角色、邀请、加入状态、创建者转交及屏蔽关系保存在服务端，仅用于家庭访问、管理与阅读过滤。我们不读取手机通讯录，也不将这些关系用于广告或跨服务追踪。"] },
      { title: "只有你主动分享的内容进入家庭服务", paragraphs: ["你选择分享到家庭的文字、感受、日期、照片及声音副本，以及分享者、家庭、来源记录标识、所选可见范围和时间等必要信息会上传到家庭服务。家庭册的名称、开篇、封面选择和整理顺序也保存在服务端。阅读时设备可能缓存所需内容；这不代表每位成员持有完整家庭备份。", "有效内容按家庭权限提供；当前家庭成员及新加入的成员可阅读相应有效分享。创建者可将分享整理进家庭册；普通成员可阅读。运营人员为处理举报、安全问题和服务故障，可在必要范围内访问服务端共享数据，不能通过家庭服务读取你未分享的私人本机记录。"] },
      { title: "照片、声音与设备权限", paragraphs: ["相机、照片读取及麦克风只用于你选择的拍摄、选图和录音。拒绝权限仍可记录文字；可在系统设置修改授权。我们不请求系统定位或通讯录权限。", "家庭分享使用另行准备的照片副本，本机原记录和系统相册原图不被改写。历史服务器照片不保证全部清除元数据；不能把分享副本视为对所有历史文件的无位置承诺。声音副本在你选择分享后才进入家庭服务。", "本机保护由系统使用 Face ID 或设备密码认证，Lampy 不取得或保存人脸数据。这项保护不是私人内容的端到端加密承诺。"] },
      { title: "登录安全与追踪", paragraphs: ["为防止登录滥用，服务器保存来源 IP、限流窗口时间与次数，并处理用于身份验证、访问控制和安全检查的会话信息。IP 不用于地理定位、广告分析或跨服务追踪，也不为这些目的对外提供。限流窗口不是删除期限；当前尚未统一自动删除全部旧限流记录。", "这些数据用于账号、家庭、安全与支持功能，并可能关联到用户。Lampy 不出售这些数据，不用于定向广告，不与其他公司的数据结合进行广告追踪。"] },
      { title: "举报、屏蔽与处理", paragraphs: ["举报会保存原因、补充说明、举报人及作者账号、家庭分享引用、提交时间和处理状态；运营处理还会记录处理原因、内容限制及账号分享限制等审计信息。举报本身不另外复制一份记录正文或媒体，但开发者可核对被举报的原家庭分享。", "屏蔽只影响你的阅读，不移除家庭成员，也不会通知对方。举报与处理记录目前没有统一的按天到期规则；相关账号和家庭的删除规则仍适用。开发者每天查看举报。支持邮件会由邮件服务处理，包含你主动提供的邮箱、正文及附件，仅用于答复、处理和必要的安全核查；邮件与举报系统不是同一存储。请勿发送密码、验证码或无关家庭内容。"] },
      { title: "撤回、退出与删除账号", paragraphs: ["分享者可在 App 内撤回本人分享；重新联网核验后，家庭阅读和家庭册不再提供该条原文与媒体。撤回是访问控制，不保证对应服务端文件、历史数据库和运维副本立即删除。撤回记录当前没有统一的单条文件到期删除期限。退出登录、离开家庭与删除账号是不同操作。", "删除账号入口为「设置 → 我的资料 → 删除账号」（英文 Settings → Profile → Delete account），需要确认并重新验证 Apple 身份。仍管理有其他成员的家庭时，应先转交或解散。删除会清除在线账号、本人分享及关联数据，使会话失效；其他成员内容保留，本机私人记录与个人册保留。媒体删除失败会进入队列重试。", "家庭解散后的内容按现有 30 天清理流程处理。删除时会尝试撤销 Apple 授权，必要时提示手动操作。相同 Apple 账号重新注册会建立新身份，不恢复原家庭。需要查询、更正、删除或其他隐私请求可联系邮箱；我们可能要求必要的身份核验，不要求你的 Apple 密码。"] },
      { title: "运维副本、服务提供商与保留边界", paragraphs: ["在线数据、日志、备份及云快照的清理相互独立。应用级运维备份配置为 7 天保留，系统日志受 30 天保留和容量上限约束；云快照和人工历史副本按各自配置或人工处置处理，不能据此保证每份历史副本均已到期删除。清理不等于验证底层存储已物理擦除。恢复时必须重新核对撤回、删除和运营下架状态，不将旧权限直接恢复上线。", "官网由 Vercel 托管，家庭服务由腾讯云托管；Apple 提供登录、系统认证和应用分发。我们使用服务提供商完成托管、安全与支持，要求按相应职责保护数据，不将账号和家庭内容提供给广告商或数据经纪商。各服务处理数据的地点受实际部署及其服务安排影响；本政策不作未经核实的特定地区驻留承诺。依法必须披露信息时，仅在适用要求范围内处理。"] },
      { title: "官网、语言偏好与政策更新", paragraphs: ["官网不提供账号登录或记录上传表单，当前页面未接入独立广告或行为分析 SDK。访问页面时，托管和网络服务仍会处理 IP、请求与必要的运行信息；这不等于网站完全不处理数据。切换语言会在浏览器设置 lampy-locale 偏好 Cookie，可通过清除网站数据删除，不用于广告追踪。", "你可通过 App 编辑昵称、撤回分享、解除屏蔽或删除账号，并在系统中管理权限。通过邮箱提出适用的访问、更正、删除等请求；用户依法享有的权利不因本政策受到排除。若数据处理方式改变，我们会更新本页日期并按需要在 App 中说明。"] },
    ],
  },
  terms: {
    title: "服务条款", summary: "Lampy 1.0.0 的使用范围、家庭内容规则、账号操作和记录保管说明。",
    updated: "更新日期：2026年10月26日 · 适用 Lampy 1.0.0", emailLabel: "支持与申诉",
    sections: [
      { title: "服务范围", paragraphs: ["Lampy 提供本机私人生活记录、文字／照片／声音、回看日历、个人生活册，以及 Apple 登录后的家庭分享、家庭册与素纸／手作纸页预览。1.0.0 新录音单段最多 1 分钟，既有长录音仍可播放。", "本版关闭购买、恢复购买、付费解锁、个人及家庭 PDF／内容包导出和打印。网站描述不能代替安装版本的实际功能；以后如推出付费能力，将另行清楚说明价格和条件。"] },
      { title: "账号与家庭操作", paragraphs: ["个人记录无需账号。家庭功能通过 Apple 登录；请保护设备和账号，不冒用他人身份。接受家庭邀请需要确认，登录本身不会自动加入家庭。请在加入或分享前确认家庭与内容。", "家庭创建者可编辑、整理和管理家庭册，普通成员可阅读；转交、移除成员与解散须遵守 App 的角色权限。成员关系不赋予任何人本机私人记录的访问权。未成年人使用时应取得适用法律要求的监护人同意；家庭邀请不替代该同意。"] },
      { title: "内容归属与分享责任", paragraphs: ["你保留自己内容的权利。请仅记录和分享你有权使用的内容，尊重照片、声音中其他人的隐私和同意。主动分享意味着允许 Lampy 在提供家庭服务所必需的范围内存储、传输、展示和整理副本，不授予用于广告或公开营销的内容许可。", "当前家庭成员及新加入成员可按权限阅读有效分享，创建者可收进家庭册。请勿分享违法、色情、暴力威胁、骚扰、侵权或侵犯隐私的内容。不要将家庭空间当成公开传播渠道。"] },
      { title: "内容安全、举报与申诉", paragraphs: ["分享前进行基础文字检查，不能保证识别全部不当内容。照片和声音等可通过举报由开发者核对。开发者每天查看举报，可下架违规分享、限制作者新增家庭分享；已有正常内容是否可读仍按权限处理。", "在他人的家庭记录「⋯」中举报或屏蔽，在「设置 → 屏蔽与举报」查看状态和解除屏蔽。举报不等于自动删除内容，屏蔽只对本人起效，不赋予家庭管理权限。可以通过 support@5sparks.ai 申诉，请提供回执及必要说明，不发送无关私人数据。"] },
      { title: "撤回与账号删除", paragraphs: ["你可撤回本人分享。重新联网核验后，不再通过家庭阅读与家庭册提供该条内容，但不能远程收回其他人在 App 外保存的副本，也不保证所有历史服务文件立即清除。", "退出登录只退出这台设备，不删除私人记录。删除账号请到「设置 → 我的资料 → 删除账号」，重新验证 Apple 身份；有其他成员的创建者须先转交或解散。删除在线账号和本人分享不删除本机私人记录，也不删除其他成员内容。媒体和运维副本的清理边界见隐私政策。"] },
      { title: "保管记录与服务维护", paragraphs: ["请自行保管本机私人记录和设备。Lampy 不提供私人记录云备份、异常恢复或内容包导入恢复服务；家庭分享不是完整个人库备份。卸载、设备损坏或系统备份变化可能造成记录丢失。当前版本也没有正式导出入口。", "服务可能因维护、网络或第三方服务出现暂时不可用。我们会通过必要维护保护访问权限和处理内容问题，不承诺不间断服务。本说明不免除依法不得免除的责任，也不限制你依法享有的权利。重要功能或条款发生变化时，我们会更新说明并按需要通知。"] },
    ],
  },
  contact: {
    title: "联系 Lampy", summary: "功能帮助、家庭内容举报、申诉与隐私请求，请联系 support@5sparks.ai。",
    updated: "更新日期：2026年10月26日", emailLabel: "给 Lampy 开发者发邮件",
    sections: [
      { title: "功能帮助", paragraphs: ["请说明问题发生的步骤、App 版本与 build、设备型号和系统版本。截图请遮住私人记录、家人昵称与账号信息。此邮箱由开发者查看；普通咨询不承诺固定回复时限。"] },
      { title: "家庭举报与申诉", paragraphs: ["优先在 App 的家庭记录「⋯」中举报；可在「设置 → 屏蔽与举报」查看回执和处理结果。开发者每天查看举报。邮件申诉请附回执编号和必要说明，不要发送完整家庭记录或可播放声音。", "无法使用 App 时，也可通过邮箱反映内容安全问题，说明相关家庭记录的必要定位信息。我们会在必要范围内核对身份与内容。Lampy 支持邮箱不是紧急救助渠道。"] },
      { title: "账号与隐私请求", paragraphs: ["删除账号可在「设置 → 我的资料 → 删除账号」完成；需要重新验证 Apple 身份，创建者如有其他成员须先转交或解散。删除不会清空你的本机私人记录。", "如无法使用 App，或要提出适用的访问、更正、删除等请求，请邮件联系。我们可能请求必要的身份核验；不要提供 Apple 密码、设备密码、验证码、会话令牌或私钥。邮件及附件会由邮件服务处理，请只提供处理问题所需的信息。"] },
    ],
  },
};
const en: Record<LegalKind, LegalDocument> = {
  privacy: {
    title: "Privacy Policy", summary: "How Lampy 1.0.0 and this website handle private records, family sharing, accounts, security and reports, and the choices you have.",
    updated: "Updated October 26, 2026 · Applies to Lampy 1.0.0", emailLabel: "Privacy and data requests",
    sections: [
      { title: "Who is responsible", paragraphs: ["Lampy is operated by its developer, who is responsible for the processing described here. Contact support@5sparks.ai for support, privacy inquiries and appeals. This policy distinguishes the app from the website."] },
      { title: "Private records stay on your device by default", paragraphs: ["Unshared personal text, feelings, dates, photos, audio and personal albums stay in the app's storage on your device and are not automatically uploaded to Lampy's family service. Private records do not require an account. Signing in does not automatically link, migrate or synchronize your personal library across devices.", "Lampy is a recording and reflection tool, not a private-record cloud backup or exceptional recovery service. Keep your device and records safe. System backups depend on your operating system and settings; uninstalling usually removes app storage. Version 1.0.0 has no personal or family finished-product export, PDF, content-package or printing entry."] },
      { title: "Apple sign-in, nicknames and family relationships", paragraphs: ["For family features, the service verifies the identifier Apple provides and stores Lampy user identifiers, sessions, expiry times, nicknames and necessary authorization challenges. Production Apple sign-in does not request your name or email, and accounts are not automatically merged by email. Your nickname identifies you within a family.", "Family names, membership, roles, invitations, joining status, creator transfers and blocks are stored on the server solely for family access, management and reading filters. Lampy does not read your phone address book or use these relationships for advertising or cross-service tracking."] },
      { title: "Only content you choose to share enters the family service", paragraphs: ["Sharing uploads the selected text, feelings, dates, photo and audio copies, plus necessary author, family, source-record identifiers, selected audience and time information. Family album names, openings, cover choices and record order are also stored on the server. Devices may cache content needed for reading; this is not a complete backup held by every member.", "Available content is served under family permissions; current and newly joined members can read the corresponding valid shares. Creators may organize them into family albums; ordinary members may read. Operators may access server-side shared data as needed for reports, safety and service faults. The family service cannot read private on-device records you have not shared."] },
      { title: "Photos, audio and device permissions", paragraphs: ["Camera, photo access and microphone permissions support the capture, selection and recording actions you choose. You can still write text after refusing permission and can change permissions in system settings. Lampy does not request system location or address-book access.", "Family sharing uses separately prepared photo copies without rewriting your private record or system photo original. Not every historical server photo is guaranteed to have all metadata removed; the copy-preparation process is not a blanket no-location guarantee for every historical file. Audio copies enter the service only when you choose to share them.", "App Lock uses system Face ID or device-passcode authentication. Lampy does not receive or store face data. App Lock is not a promise of end-to-end content encryption."] },
      { title: "Login security and tracking", paragraphs: ["To prevent login abuse, the server stores source IP addresses, rate-limit window times and counts, and processes session information for authentication, access control and security checks. IP addresses are not used or disclosed for location inference, advertising analytics or cross-service tracking. A rate-limit window is not a deletion deadline; this version does not uniformly expire all old rate-limit rows.", "These data support account, family, security and support functions and may be linked to users. Lampy does not sell these data, use them for targeted advertising, or combine them with other companies' data for advertising tracking."] },
      { title: "Reports, blocks and moderation", paragraphs: ["Reports store reasons, additional explanations, reporter and author accounts, family-share references, submission time and status. Moderation stores reasons, content restrictions, account sharing restrictions and audit records. A report does not create a separate copy of the record text or media, but the developer may inspect the original reported family share.", "Blocking filters your reading only, does not remove a family member and does not notify them. Reports and moderation records have no uniform age-based expiry; applicable account and family deletion rules still apply. The developer reviews reports daily. Support email is processed by the email service and includes the address, text and attachments you provide, solely for replies, handling requests and necessary security checks. Email and in-app reports are separate stores. Do not send passwords, verification codes or unrelated family content."] },
      { title: "Withdrawal, sign-out and account deletion", paragraphs: ["Authors can withdraw their shares in the app. After an online access check, family reading and albums no longer provide that record's text or media. Withdrawal controls access and does not guarantee immediate deletion of server files, historical database data or operational copies. There is currently no uniform per-file expiry for withdrawn shares. Signing out, leaving a family and deleting an account are separate actions.", "Delete your account at Settings → Profile → Delete account, confirm and reauthorize with Apple. Creators managing families with other members must first transfer ownership or dissolve those families. Deletion removes the online account, your shares and associated data, and invalidates sessions. Other members' content stays; private on-device records and personal albums stay. Failed media-file removal is queued for retry.", "Dissolved-family content follows the existing 30-day cleanup process. Deletion attempts Apple authorization revocation and may ask you to finish it manually. Registering again with the same Apple account creates a new identity and does not restore old families. Contact the email address for applicable access, correction, deletion or other privacy requests. Necessary identity verification may be required; never provide your Apple password."] },
      { title: "Operational copies, providers and retention boundaries", paragraphs: ["Online data, logs, backups and cloud snapshots have separate cleanup lifecycles. App-managed operational backups are configured for seven-day retention, and system logs are constrained by a 30-day retention setting and storage limits. Cloud snapshots and historical manual copies follow their own configurations or manual disposition; this does not establish that every historical copy has expired. Cleanup is not verification of physical erasure from underlying storage. Restoration requires reconciling withdrawals, deletion and moderation before serving content or permissions again.", "Vercel hosts the website; Tencent Cloud hosts the family service. Apple provides sign-in, system authentication and app distribution. Providers support hosting, security and support and are required to protect data within their responsibilities. We do not provide account or family content to advertisers or data brokers. Processing locations depend on actual deployments and provider arrangements; no unverified region-specific residency promise is made here. Where disclosure is legally required, it is handled within the applicable requirements."] },
      { title: "Website, language preferences and updates", paragraphs: ["The website has no account sign-in or record-upload form and currently integrates no separate advertising or behavioral-analytics SDK. Hosting and networking services still process IP addresses, requests and necessary operational information to deliver pages; the website is not data-free. Switching language sets a lampy-locale preference cookie, removable by clearing website data, not used for advertising tracking.", "Use the app to edit your nickname, withdraw shares, unblock members or delete your account, and system settings to manage permissions. Email us about applicable access, correction, deletion and other rights. This policy does not exclude statutory rights. Changes to processing will be reflected in this page's date and explained in the app where needed."] },
    ],
  },
  terms: {
    title: "Terms of Service", summary: "The scope of Lampy 1.0.0, family content rules, account controls and responsibility for keeping your records.",
    updated: "Updated October 26, 2026 · Applies to Lampy 1.0.0", emailLabel: "Support and appeals",
    sections: [
      { title: "Scope of the service", paragraphs: ["Lampy offers private on-device text, photos and audio, a revisit calendar, personal albums, and Apple-authenticated family sharing, family albums and plain-paper/handmade paper previews. New recordings in 1.0.0 are limited to one minute per segment; existing longer recordings remain playable.", "Purchases, restoration, paid unlocks, personal and family PDF/content-package export and printing are closed in this version. Website descriptions do not replace the installed version's actual features. Any future paid features will have their prices and conditions explained separately."] },
      { title: "Accounts and families", paragraphs: ["Private records do not require an account. Family features use Apple sign-in. Protect your device and account and do not impersonate others. Joining an invitation requires confirmation; signing in does not automatically join a family. Check the family and content before joining or sharing.", "Creators may edit, organize and manage family albums; ordinary members may read. Transfers, member removal and dissolution follow the app's role permissions. Family membership never gives someone access to private on-device records. Minors should have any guardian consent required by applicable law; a family invitation does not replace it."] },
      { title: "Content ownership and sharing responsibility", paragraphs: ["You retain rights to your content. Record and share only material you are entitled to use, respecting the privacy and consent of people in photos or recordings. Choosing to share permits Lampy to store, transmit, display and organize copies only as necessary to provide family features; it does not grant advertising or public marketing rights.", "Current and newly joined members may read valid shares under family permissions, and creators may add them to family albums. Do not share unlawful, pornographic, threatening, harassing, infringing or privacy-violating material. A family space is not a public distribution channel."] },
      { title: "Safety, reports and appeals", paragraphs: ["Basic text checks run before sharing and cannot identify every kind of objectionable content. Photos, audio and other shared content can be reported for developer review. The developer checks reports daily and may remove violating shares or restrict new family sharing by an author; existing valid content remains subject to access permissions.", "Use the ⋯ menu on another member's family record to report or block them. View status and unblock under Settings → Blocked members and reports. Reporting does not automatically delete content; blocking affects your reading only and does not grant management permissions. Appeal to support@5sparks.ai with the receipt and necessary explanation, without unrelated private data."] },
      { title: "Withdrawal and account deletion", paragraphs: ["You may withdraw your own shares. After an online check, family reading and albums no longer provide that content. Copies others have saved outside the app cannot be remotely recalled, and historical service files may not disappear immediately.", "Sign-out affects this device's session and does not delete private records. Delete an account through Settings → Profile → Delete account and reauthorize with Apple; creators with other members must transfer or dissolve first. Online account and share deletion does not erase private on-device records or other members' content. See the Privacy Policy for media and operational-copy cleanup boundaries."] },
      { title: "Keeping records and service maintenance", paragraphs: ["Keep your private records and device safe. Lampy does not provide private-record cloud backup, exceptional recovery or content-package import recovery. Family sharing is not a complete personal-library backup. Uninstalling, device damage or system backup changes may cause loss. This version has no finished-product export entry.", "Maintenance, networking and third-party services may cause temporary unavailability. Necessary maintenance protects access and handles content problems; uninterrupted service is not promised. This does not exclude non-excludable liability or statutory rights. Important feature or terms changes will be documented and notified where needed."] },
    ],
  },
  contact: {
    title: "Contact Lampy", summary: "For help, family-content reports, appeals and privacy requests, contact support@5sparks.ai.",
    updated: "Updated October 26, 2026", emailLabel: "Email the Lampy developer",
    sections: [
      { title: "Help with the app", paragraphs: ["Describe the steps, app version and build, device model and operating system. Hide private records, family nicknames and account details in screenshots. The developer reads this mailbox; no fixed response time is promised for general inquiries."] },
      { title: "Family reports and appeals", paragraphs: ["Prefer reporting through the family record's ⋯ menu in the app. Find receipts and decisions at Settings → Blocked members and reports. The developer reviews reports daily. Include a receipt number and necessary explanation when appealing by email, without complete family records or playable recordings.", "If you cannot use the app, email the necessary details to locate the family-content issue. We will verify identity and content as needed. Lampy support is not an emergency assistance service."] },
      { title: "Accounts and privacy requests", paragraphs: ["Delete your account at Settings → Profile → Delete account with fresh Apple authorization. Creators managing other members must first transfer or dissolve. Deletion does not clear private records on your device.", "If you cannot use the app or wish to exercise applicable access, correction or deletion rights, email us. Necessary identity verification may be required. Do not send Apple passwords, device passcodes, verification codes, session tokens or private keys. Email and attachments are processed by the mail service; include only what is needed to handle the request."] },
    ],
  },
};

const mainlandPrivacy: LegalDocument = {
  ...zh.privacy,
  summary: "了解 Lampy 中国大陆服务如何处理本机记录、账号和家庭分享，以及如何行使你的个人信息权利。",
  updated: "适用于 Lampy 中国大陆服务",
  sections: zh.privacy.sections.flatMap(section => {
    if (section.title === "Apple 登录、昵称与家庭关系") {
      return [{
        title: "登录、昵称与家庭关系",
        paragraphs: [
          "开通家庭功能后，我们处理登录所需的 Apple 账号标识，或你用于邮箱验证码登录的邮箱地址，以及 Lampy 账号标识、会话和昵称。家庭名称、成员、邀请及屏蔽关系用于家庭访问和管理。",
          "登录会使用账号所属的家庭服务区。旅行或更换网络不会自动搬迁家庭记录。"
        ],
      }];
    }
    if (section.title === "运维副本、服务提供商与保留边界") {
      return [{
        title: "中国大陆家庭服务与运维副本",
        paragraphs: [
          "lampy.cn 和中国大陆家庭服务使用腾讯云中国大陆服务器。大陆家庭账号、分享内容及媒体保存在该服务区。美区家庭服务独立运行。",
          "申请删除账号后，在线数据与历史运维副本按各自流程处理。Apple 提供系统登录与分发，邮件服务处理验证码或你主动寄送的支持邮件。请只提供办理请求所需的信息。"
        ],
      }];
    }
    return [section];
  }),
};

const mainlandContact: LegalDocument = {
  ...zh.contact,
  summary: "中国大陆版使用帮助、家庭举报申诉和个人信息请求：support@5sparks.ai。",
  updated: "适用于 Lampy 中国大陆服务",
  sections: [
    { title: "使用帮助", paragraphs: ["请注明使用的是中国大陆家庭服务，附上 App 版本、手机型号及问题出现的步骤。截图请遮住家庭名称、账号和私人记录。"] },
    { title: "家庭举报与申诉", paragraphs: ["优先在家庭记录的「⋯」菜单里举报。申诉时可通过邮件提供举报回执和简要说明。"] },
    { title: "访问、更正或删除个人信息", paragraphs: ["可在 App 的账号页面发起删除，也可以通过邮箱提出访问、更正、删除等请求。为核实身份，我们只会索取处理所需的信息。请勿发送密码、验证码、会话令牌或完整家庭记录。"] },
  ],
};

export function getLegalDocument(locale: SupportedLocale, kind: LegalKind): LegalDocument {
  const mainlandSite = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") === "https://lampy.cn";
  if (mainlandSite && locale === "zh-CN") {
    if (kind === "privacy") return mainlandPrivacy;
    if (kind === "contact") return mainlandContact;
  }
  return (locale === "zh-CN" ? zh : en)[kind];
}
