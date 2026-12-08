import React from "react";
import { Link } from "react-router-dom";

export const TermsOfServiceZh: React.FC = () => {
  return (
    <>
      <section className="rounded-lg border border-border/80 bg-muted/40 px-4 py-3 text-xs text-muted-foreground">
        本中文版本仅供阅读参考；如与英文原版在含义或解释上存在任何差异，均以英文版为准。
      </section>

      <section className="space-y-3">
        <p className="text-muted-foreground">
          创建账号或使用 Better Memory（下称「本服务」），即表示你同意遵守本服务条款及我们的{" "}
          <Link
            to="/privacy"
            className="text-foreground underline underline-offset-2 hover:no-underline"
          >
            隐私政策
          </Link>
          。如你不同意，请勿使用本服务。我们可能会不时更新本条款；更新后继续使用本服务即视为你接受修订后的条款。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">服务内容</h2>
        <p className="text-muted-foreground">
          Better Memory
          帮助你在笔记本中整理学习与科研资料、添加来源（包括文件、网页链接及在启用时可选的 Google
          Drive
          导入）、围绕你的材料进行检索增强对话、发现并审阅学术或网页来源，以及生成学习与研究产出（例如报告、闪卡、测验、思维导图、信息图、表格、音频概览、书面问答练习与文献综述表）。产品功能可能会随时调整，我们也可能暂停或停止部分服务。
        </p>
        <p className="text-muted-foreground">
          当我们使用协作或分享功能时，你需确保只分享你有权共享的内容，并对接收方如何使用该共享访问负责。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">移动应用</h2>
        <p className="text-muted-foreground">
          本条款同样适用于我们的 iOS 与 Android 应用。如果你通过 Apple App Store 下载 iOS
          应用，Apple 的{" "}
          <a
            href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
            className="text-foreground underline underline-offset-2 hover:no-underline"
          >
            许可应用程序最终用户许可协议（Standard EULA）
          </a>{" "}
          亦同时适用于你对该应用的使用。如果你通过 Google Play 下载 Android 应用，Google Play
          的相关条款亦同时适用。Apple 与 Google 对本服务及其内容不承担责任。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">账号规则</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>你必须年满 13 周岁方可使用本服务。</li>
          <li>
            你可以通过 Google
            或邮箱加密码方式登录；邮箱登录流程可能会向你的邮箱发送一次性验证码或登录链接。
          </li>
          <li>请妥善保管账号凭据，如怀疑存在未经授权的访问请及时通知我们。</li>
          <li>你对你账号下发生的所有活动承担责任。</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">订阅与计费</h2>
        <p className="text-muted-foreground">
          我们可能提供免费方案与付费方案。付费订阅通过 Stripe
          按结账页面展示的条件扣费。除法律另有强制要求外，已支付费用通常不予退还。你可以按应用内提供的操作取消订阅；取消通常在当前计费周期结束时生效。我们可能在依法给予合理通知后调整价格。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">合理使用规范</h2>
        <p className="text-muted-foreground">你同意不会从事以下行为：</p>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>违反适用法律或侵害他人合法权益（包括知识产权与隐私权）。</li>
          <li>上传恶意软件、探测或破坏系统安全，或绕过配额限制与访问控制。</li>
          <li>利用本服务生成或协助传播非法、滥用或有害内容。</li>
          <li>以损害服务正常运行或其他用户体验的方式进行抓取、过载请求或自动化滥用。</li>
        </ul>
        <p className="text-muted-foreground">
          对于违反上述规则的账号，我们有权暂停或终止其访问权限。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">你的内容</h2>
        <p className="text-muted-foreground">
          你对你提交的内容保留所有权。你授予我们为运行本服务所必需的托管、处理与展示许可（包括按隐私政策所述将部分内容发送给子处理方）。你声明并保证你有权提交上述内容。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">AI 生成内容</h2>
        <p className="text-muted-foreground">
          AI
          输出可能存在错误、遗漏或过时信息，仅作为信息辅助工具，不构成专业意见。你需自行对如何使用相关输出负责，包括核实重要事实与出处。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">我们的权利</h2>
        <p className="text-muted-foreground">
          本服务、其软件代码及我们的品牌标识均归我们或我们的许可方所有。除本条款或法律明确允许外，不得复制或滥用。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">免责声明</h2>
        <p className="text-muted-foreground">
          在法律允许的最大范围内，本服务按「现状」提供，不附带任何明示或默示保证。我们不保证服务不中断或完全无错误，也不对你导入的第三方来源作出背书。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">责任限制</h2>
        <p className="text-muted-foreground">
          在法律允许的最大范围内，我们对任何间接、附带、特殊、后果性或惩罚性损害，以及数据、利润或商誉损失不承担责任。就任何索赔而言，我们的累计赔偿责任上限以以下两者较高者为准：(a)
          你在索赔前十二个月内为本服务支付的费用总额，或 (b) 一百加元（CAD
          $100），除非适用法律不允许此项责任上限。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">终止服务</h2>
        <p className="text-muted-foreground">
          你可以随时停止使用本服务。在法律允许范围内，如发生违规、安全风险、法律要求或长期不活跃，我们可以在通知或不通知的情况下暂停或终止你的访问权限。访问权限终止后，我们可能会依据隐私政策与数据保留实践删除相关数据。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">适用法律与争议解决</h2>
        <p className="text-muted-foreground">
          Better Memory 位于加拿大不列颠哥伦比亚省（British
          Columbia）并从该地运营。本条款受不列颠哥伦比亚省法律及适用于该省的加拿大联邦法律管辖，不考虑会导致适用其他司法辖区法律的冲突法规则。发生争议时双方应首先通过联系我们协商解决；如需正式解决，你与我们均服从不列颠哥伦比亚省法院的非排他性管辖权，但你所在省、地区或国家依法强制适用的消费者保护规则仍可能对你适用。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">赔偿责任</h2>
        <p className="text-muted-foreground">
          在法律允许的范围内，对于因你使用本服务、你提交的内容或你违反本条款而引起的任何第三方索赔，你同意为我们及我们的关联方、高级职员与代理人进行抗辩并予以赔偿。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">其他条款</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>本服务条款与隐私政策共同构成双方就本主题达成的完整协议。</li>
          <li>如其中任何条款被认定不可执行，其余条款仍然继续有效。</li>
          <li>我们有权转让本服务；未经我们同意，你不得转让本条款项下的权利或义务。</li>
        </ul>
      </section>

      <section className="space-y-3 border-t border-border pt-10">
        <h2 className="text-base font-semibold text-foreground">联系我们</h2>
        <p className="text-muted-foreground">
          如对本服务条款有任何疑问，请联系：{" "}
          <a
            href="mailto:support@better-memory.com"
            className="text-foreground underline underline-offset-2 hover:no-underline"
          >
            support@better-memory.com
          </a>
        </p>
      </section>
    </>
  );
};
