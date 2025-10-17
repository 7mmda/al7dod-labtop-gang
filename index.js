const { Client, GatewayIntentBits, SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, REST, Routes } = require('discord.js');
require('dotenv').config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
    ]
});

const commands = [
    new SlashCommandBuilder()
        .setName('laptopgang')
        .setDescription('نظام لابتوب إدارة العصابات')
        .toJSON(),
    new SlashCommandBuilder()
        .setName('info')
        .setDescription('معلومات حول البوت')
        .toJSON()
];

client.once('ready', async () => {
    console.log(`✅ البوت جاهز! تم تسجيل الدخول باسم ${client.user.tag}`);
    
    client.user.setPresence({
        activities: [
            { name: 'Developer By : ALSHARQI & ', type: 0 }
        ],
        status: 'online'
    });

    const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);
    
    try {
        console.log('🔄 جاري تحديث أوامر التطبيق (/)...');
        
        await rest.put(
            Routes.applicationCommands(client.user.id),
            { body: commands }
        );
        
        console.log('✅ تم تحديث أوامر التطبيق بنجاح!');
    } catch (error) {
        console.error('❌ خطأ في تحديث الأوامر:', error);
    }
});

client.on('interactionCreate', async interaction => {
    if (interaction.isChatInputCommand()) {
        if (interaction.commandName === 'laptopgang') {
            const embed = new EmbedBuilder()
                .setColor('#2b2d31')
                .setTitle('💻 نظام لابتوب العصابات')
                .setDescription('اختر القسم الذي تريد الوصول إليه من الأزرار بالأسفل')
                .setFooter({ text: 'نظام لابتوب العصابات - سيرفر رول بلاي' })
                .setTimestamp();

            const row = new ActionRowBuilder()
                .addComponents(
                    new ButtonBuilder()
                        .setCustomId('gang_managers')
                        .setLabel('مسؤولين العصابات')
                        .setStyle(ButtonStyle.Primary)
                        .setEmoji('📋'),
                    new ButtonBuilder()
                        .setCustomId('gangs_list')
                        .setLabel('العصابات')
                        .setStyle(ButtonStyle.Success)
                        .setEmoji('🏴'),
                    new ButtonBuilder()
                        .setCustomId('gang_sprays')
                        .setLabel('بخاخ العصابات')
                        .setStyle(ButtonStyle.Secondary)
                        .setEmoji('🎨'),
                    new ButtonBuilder()
                        .setCustomId('buy_spray')
                        .setLabel('شراء بخاخ جديد')
                        .setStyle(ButtonStyle.Danger)
                        .setEmoji('🛒')
                );

            await interaction.reply({ embeds: [embed], components: [row] });
        }

        if (interaction.commandName === 'info') {
            const embed = new EmbedBuilder()
                .setColor('#2b2d31')
                .setTitle('📋 معلومات حول البوت')
                .setDescription(`**OWNER BOT : ALSHARQI**  
**DEVELOPER BOT : ALSHARQI**  
**STATUS BOT : ONLINE 24H**`)
                .setTimestamp();

            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }

    if (interaction.isButton()) {
        if (interaction.customId === 'gang_managers') {
            const embed = new EmbedBuilder()
                .setColor('#2b2d31')
                .setDescription(`** __ مسؤولين العصابات <:emoji_99:1425537350016041011> 

-

مسؤول العصابات ( ALSHARQI ) 

نائب مسؤول العصابات ( Nawaf ) 

-

رئيس انظمة العصابات ( ALSHARQI ) 

مشرف العصابات ( ALSHARQI ) 

__ **`)
                .setTimestamp();

            await interaction.reply({ embeds: [embed], ephemeral: true });
        }

        if (interaction.customId === 'gangs_list') {
            const embed = new EmbedBuilder()
                .setColor('#2b2d31')
                .setDescription(`** __ العصابات المتاحة في نظام لابتوب <:emoji_99:1425537350016041011> 

-

عصابة البلاك ريبـرز <:emoji_102:1425562132799553627> 

-

عصابة البلاك استريـنو <:emoji_104:1425901491302174840> 

-

عصـابة الساوث سايد <:emoji_107:1427261706471739573> 

-

عصـابة سوبـيا <:emoji_105:1427261668471078973> 

-

عصـابة 911 <:emoji_106:1427261687496446023> 

-


يوجد فقط هاذي العصابات في النظام المتاح او فقط 5 عصـابات المتاحة <:emoji_99:1425537350016041011> __ **`)
                .setTimestamp();

            await interaction.reply({ embeds: [embed], ephemeral: true });
        }

        if (interaction.customId === 'gang_sprays') {
            const embed = new EmbedBuilder()
                .setColor('#2b2d31')
                .setImage('https://cdn.discordapp.com/attachments/1427014444889669632/1427762983525810318/6E3B2385-065E-48D7-A6D3-87324B8EB1B4.jpg?ex=68f00b65&is=68eeb9e5&hm=742a5773f9ed4173c7c5880ae1ef2d43bee0d5e6ae6d09da3a0693fec6a42a19&')
                .setDescription(`**__ نظام البخاخات للعصابات <:emoji_99:1425537350016041011> 

-

البخاخ الذي باللون الأبيض : ( مستولى علية من قبل عصابة البلاك ريبرز <:emoji_102:1425562132799553627>  ) 

البخاخ الذي باللون الأسود : ( مستولى علية من قبل عصابة البلاك استـرينو <:emoji_104:1425901491302174840>  ) 

البخاخ الذي باللون الرصـاصي : ( مستولى علية من قبل عصابة سـوبيا <:emoji_105:1427261668471078973>   ) 

البخاخ الذي باللون الازرق : ( مستولى علية من قبل عصابة 911 <:emoji_106:1427261687496446023>   ) 

البخاخ الذي باللون البـني : ( مستولى علية من قبل عصابة الساوث سايد  <:emoji_107:1427261706471739573>   ) 
-

البخاخ الذي باللون الاحمر ( منطقة مسؤولين العصابات <:emoji_99:1425537350016041011>  ) 

-

by : ALSHARQI <:emoji_1:1424828612829380668> 
 __ **`)
                .setTimestamp();

            await interaction.reply({ embeds: [embed], ephemeral: true });
        }

        if (interaction.customId === 'buy_spray') {
            const embed = new EmbedBuilder()
                .setColor('#2b2d31')
                .setDescription(`** __ لـشراء بخاخ جديد يرجى التواصل مع ( ALSHARQI - الشـرقي ) عبر التكت 

-

سعر البخاخات بالكريدت <:emoji_99:1425537350016041011> 

-

بخاخ واحد 10k 

بخاخين 25k

3 بخاخات 40k

-

عرض 12 بخاخ ب 90 الف

-

العمـلة كريدت ( بروبوت ) __ **`)
                .setTimestamp();

            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
});

client.login(process.env.DISCORD_TOKEN);