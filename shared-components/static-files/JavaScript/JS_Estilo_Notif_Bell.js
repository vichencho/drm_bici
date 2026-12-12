var NotifBadge = {

    selector: '.notif-bell-nav',

    update: function(count) {
        var $bell  = apex.jQuery(NotifBadge.selector);
        var $badge = $bell.find('.t-Button-badge');

        count = parseInt(count, 10);

        if (!isNaN(count) && count > 0) {
            $badge.text(count > 99 ? '99+' : count);
            $bell.addClass('has-notif');
        } else {
            $badge.text('');
            $bell.removeClass('has-notif');
        }
    },

    // Versión sin AJAX: lee el item de sesión directamente
    refreshFromSession: function() {
        var count = apex.item('G_NOTIF_NO_VISTAS') 
                    ? apex.item('G_NOTIF_NO_VISTAS').getValue() 
                    : $v('G_NOTIF_NO_VISTAS');
        NotifBadge.update(count);
    },

    // Versión con AJAX: consulta al servidor
    refreshFromServer: function() {
        apex.server.process('REFRESH_NOTIF_COUNT', {}, {
            success: function(data) {
                NotifBadge.update(data.count);
                // Actualizar también el item de sesión
                apex.item && apex.item('G_NOTIF_NO_VISTAS') 
                    ? apex.item('G_NOTIF_NO_VISTAS').setValue(data.count)
                    : null;
            },
            error: function(xhr, status, error) {
                console.warn('Error REFRESH_NOTIF_COUNT:', status, error);
                // Fallback: usar el valor de sesión
                NotifBadge.refreshFromSession();
            }
        });
    },

    startPolling: function(segundos) {
        segundos = segundos || 60;
        // Primera carga: usar sesión (inmediato, sin AJAX)
        NotifBadge.refreshFromSession();
        // Luego refrescar desde servidor periódicamente
        setInterval(NotifBadge.refreshFromServer, segundos * 1000);
    }
};

apex.jQuery(document).ready(function() {
    // Pequeño delay para asegurar que el DOM del NavBar esté listo
    setTimeout(function() {
        NotifBadge.startPolling(60);
    }, 500);

    apex.jQuery(document).on('apexafterclosedialog', function(e, data) {
        if (data && data.dialogPageId == 101) {
            NotifBadge.refreshFromServer();
        }
    });
});